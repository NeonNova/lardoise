#!/usr/bin/env node
/**
 * Generates all 54 recipe images via Stable Horde (free community GPU network).
 * Model: "ICBINP - I Can't Believe It's Not Photography" — photorealistic food.
 *
 * Flow:
 *   1. Submit all pending jobs to Stable Horde in one pass.
 *   2. Poll every 12 s; download + update MDX as each job completes.
 *   3. Saves to public/images/recipes/[slug].webp
 *   4. Rewrites the image: field in each MDX frontmatter.
 *
 * Resume-safe: slugs with an existing .webp are skipped on re-run.
 * Usage: node scripts/generate-images.mjs
 */

import { createWriteStream, mkdirSync, existsSync, readFileSync, writeFileSync } from 'fs';
import { request as httpsRequest, get as httpsGet } from 'https';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT      = join(__dirname, '..');
const OUT_DIR   = join(ROOT, 'public', 'images', 'recipes');
const MDX_DIR   = join(ROOT, 'src', 'content', 'recipes');

mkdirSync(OUT_DIR, { recursive: true });

// ─── Config ──────────────────────────────────────────────────────────────────

const HORDE = 'stablehorde.net';
const KEY   = '0000000000'; // anonymous free tier
const MODEL = "ICBINP - I Can't Believe It's Not Photography";
const NEG   = 'blurry, out of focus, low quality, ugly, text, watermark, signature, cartoon, anime, illustration, drawing, deformed, distorted, noise, grain';

// ─── Prompt factory ──────────────────────────────────────────────────────────
// The same photographic wrapper wraps every prompt → consistent look site-wide.

const M = (dish) =>
  ['award-winning professional food photography',
   'overhead flat lay composition',
   'warm golden directional side lighting with long soft shadows',
   'dark weathered grey slate surface',
   dish,
   'minimal fresh herb garnish as the only prop',
   'shallow depth of field with subtle bokeh',
   'food magazine editorial quality',
   'extreme close detail on food textures',
   'photorealistic',
   '8k',
   'no text',
   'no watermark',
  ].join(', ');

const D = (dish) =>
  ['award-winning professional food photography',
   'overhead flat lay composition',
   'soft diffused natural window light with gentle shadows',
   'white Carrara marble surface with a folded cream linen napkin',
   dish,
   'minimal elegant patisserie prop styling',
   'shallow depth of field',
   'pastry magazine editorial quality',
   'extreme close detail on dessert textures',
   'photorealistic',
   '8k',
   'no text',
   'no watermark',
  ].join(', ');

// ─── 54 recipes ──────────────────────────────────────────────────────────────

const RECIPES = [
  // Phase 1
  { slug: 'stir-fry',
    prompt: M('sizzling wok-tossed chicken stir fry with vibrant julienned red bell pepper, bright green broccoli and spring onion batons, glossy oyster and soy sauce glaze coating every piece, black ceramic wok, wisps of steam rising') },

  { slug: 'chocolate-chip-cookies',
    prompt: D('freshly baked chocolate chip cookies golden-brown at the edges, gooey pools of dark melted chocolate visible, one cookie broken open revealing a stretchy molten interior, scattered chocolate chips and flour dusting, warm golden tones') },

  { slug: 'chicken-thighs-pan-sauce',
    prompt: M('pan-seared chicken thighs in a well-seasoned cast iron skillet, deeply golden rendered crispy skin, surrounded by a dark glossy red wine pan sauce with fond, fresh thyme sprigs and smashed garlic cloves, golden fat glistening') },

  { slug: 'muffins',
    prompt: D('freshly baked blueberry muffins with perfectly domed golden-brown tops, burst blueberries creating vivid purple streaks in the crust, one muffin broken open showing a fluffy interior studded with whole berries, wire cooling rack, coarse sugar crystals on top') },

  { slug: 'mushroom-pasta',
    prompt: M('spaghetti with deeply browned cremini shiitake and oyster mushrooms, rich dark umami sauce coating every strand, generous shavings of aged parmesan falling, fresh flat-leaf parsley, pasta swirled high in a wide shallow white ceramic bowl') },

  { slug: 'brownies',
    prompt: D('fudgy dark chocolate brownies cut into squares, shiny crackled papery top, cross-section showing dense gooey interior with pockets of melted chocolate, light cocoa powder dusting, large flaky sea salt crystals glinting on top') },

  { slug: 'carbonara',
    prompt: M('authentic spaghetti carbonara in a wide white pasta bowl, silky egg and pecorino sauce coating every strand, no cream, crispy golden guanciale cubes scattered throughout, generous cracked black pepper, a wedge of aged pecorino beside the bowl') },

  { slug: 'panna-cotta',
    prompt: D('silky vanilla bean panna cotta unmolded on a white ceramic plate, perfectly smooth gently wobbling surface, topped with vivid mixed berry coulis, a split vanilla pod, berry juices pooling elegantly around the base') },

  { slug: 'fried-chicken',
    prompt: M('golden crispy fried chicken pieces with a shatteringly crunchy seasoned crust, cross-section showing juicy white meat and distinct breading layers, arranged on brown kraft paper with a lemon wedge and small ramekin of chili sauce') },

  { slug: 'donuts',
    prompt: D('pillowy yeast-raised donuts with shiny ivory sugar glaze, some dipped in dark chocolate ganache, a few with colorful sprinkles, light airy fried dough texture visible, stacked on a wooden board, glaze dripping down the sides') },

  { slug: 'french-omelette',
    prompt: M('perfect French omelette baveuse with pale golden unblemished and unbrowned surface, expertly log-rolled and folded, plated on white ceramic, sliced at one end to reveal custardy barely-set interior, finely sliced chives, melted butter glistening') },

  { slug: 'lemon-bars',
    prompt: D('classic lemon bars dusted with fine icing sugar, vibrant sunshine-yellow lemon curd over golden buttery shortbread crust in cross-section, clean sharp cut edges showing distinct layers, thin lemon slice and fresh zest curls as garnish') },

  // Phase 2
  { slug: 'chicken-stock-soup',
    prompt: M('pristine golden-amber clear chicken broth soup in a wide rimmed white bowl, shredded tender poached chicken, silky egg noodles, thinly sliced spring onions floating, the stock perfectly crystal-clear catching the light') },

  { slug: 'cheesecake',
    prompt: D('New York baked cheesecake with a perfectly smooth unblemished surface, slight golden tinge on top, one clean slice removed revealing dense creamy white interior, fresh whole strawberries and glossy ruby compote cascading over one side') },

  { slug: 'risotto',
    prompt: M("creamy porcini mushroom risotto flowing on a warm wide white plate, all'onda texture with a perfect lazy wave, whole roasted porcini arranged on top, aged parmesan shavings, fresh thyme leaves, small drizzle of truffle oil") },

  { slug: 'tiramisu',
    prompt: D('classic Italian tiramisu in a rectangular glass dish, three perfectly distinct alternating layers — espresso-soaked ladyfingers and mascarpone cream — visible through the glass, the top evenly dusted with dark cocoa powder') },

  { slug: 'thai-green-curry',
    prompt: M("fragrant Thai green curry with chicken in a wide white ceramic bowl, vibrant creamy coconut milk sauce in emerald green, tender chicken and Thai eggplant, fresh Thai basil leaves, sliced bird's eye chili, jasmine rice alongside") },

  { slug: 'coconut-panna-cotta',
    prompt: D('coconut panna cotta unmolded on a white plate, pure white with a gentle wobble, topped with cubed ripe golden mango in syrup and toasted golden coconut flakes, a fresh kaffir lime leaf as garnish') },

  { slug: 'handmade-pasta',
    prompt: M('fresh handmade egg tagliatelle pasta nests on a wooden board dusted with semolina, rich golden egg-dough colour, rough hand-rolled texture visible on every strand, a flour-dusted rolling pin and pasta wheel resting nearby') },

  { slug: 'fruit-tart',
    prompt: D('classic French fruit tart in a fluted tin, perfectly golden shortcrust pastry shell, thick vanilla pastry cream visible at the edges, fresh strawberries blueberries raspberries and sliced kiwi in a decorative pattern, shining apricot glaze over everything') },

  { slug: 'momos',
    prompt: M('steamed Tibetan momos dumplings in a bamboo steamer basket, perfectly pleated folds showing skilled craftsmanship, slightly translucent steamed wrappers, a ceramic bowl of red chili chutney for dipping, some pan-fried momos with golden crispy bottoms') },

  { slug: 'steamed-sponge-cake',
    prompt: D('Chinese steamed sponge cake turned out from its tin, pale ivory springy exterior, cross-section showing open airy crumb with no crust, minimal elegant presentation, a light drift of icing sugar, the texture communicating gentle steam cooking') },

  { slug: 'roast-chicken',
    prompt: M('whole perfectly roast chicken with deeply golden lacquered blistered skin on a wooden carving board, one breast carved open showing extraordinarily juicy white meat, golden roasting juices pooling, fresh tarragon sprigs and charred lemon halves') },

  { slug: 'apple-crumble',
    prompt: D('apple crumble in a rustic oval ceramic baking dish, deeply golden buttery oat and brown sugar crumble topping with crunchy caramelised edges, cinnamon-spiced apple filling bubbling at the edges, a generous scoop of vanilla ice cream melting on top, steam rising') },

  // Phase 3
  { slug: 'fish-cookery',
    prompt: M('perfectly pan-seared pomfret or sea bass fillet with shatteringly crispy golden skin curling at edges, noisette-brown butter with capers and lemon slices in the pan, fine dining plating with seasonal green vegetables') },

  { slug: 'creme-brulee',
    prompt: D('classic crème brûlée in a wide white ramekin, perfectly caramelized amber glass-like sugar crust with visible blowtorch marks, a spoon cracking through the brittle top to reveal silky pale vanilla custard, a split vanilla pod') },

  { slug: 'biryani',
    prompt: M('Hyderabadi dum chicken biryani on a large copper platter, long perfectly separated basmati grains with vivid saffron-golden streaks, whole spices star anise and black cardamom visible, bone-in chicken pieces, crispy fried onions birista and fresh mint and coriander generously scattered on top') },

  { slug: 'shahi-tukda',
    prompt: D('Shahi Tukda royal Indian bread pudding on a silver plate, deep-fried bread triangles soaked in saffron cardamom rabri, a drizzle of reduced rabri on top, edible silver varq decoration, crushed pistachios and dried rose petals, regal Mughal presentation') },

  { slug: 'pizza',
    prompt: M('Neapolitan pizza margherita with characteristic blistered and charred leopard-spotted cornicione crust, fresh buffalo mozzarella melted in pools, vivid San Marzano tomato sauce, two large fresh basil leaves wilting beautifully, a drizzle of extra virgin olive oil') },

  { slug: 'gelato',
    prompt: D('artisan gelato scoops pressed into a white ceramic cup, dense incredibly smooth texture showing low overrun, pale creamy vanilla and vivid green pistachio varieties together, the gelato pressed to show proper artisan density') },

  { slug: 'wok-stir-fry',
    prompt: M('restaurant-quality wok hei chicken stir fry with dramatic charred edges from screaming high heat, velveted silky tender chicken alongside vibrant capsicum and spring onion, deep glossy caramel-brown sauce, smoke marks visible, Chinese restaurant presentation') },

  { slug: 'souffle',
    prompt: D('perfect chocolate soufflé risen dramatically above the rim of a white ramekin, deep dark chocolate colour, light dusting of icing sugar, photographed at peak rise, the magnificent risen silhouette against the marble surface, fleeting and dramatic') },

  { slug: 'ramen',
    prompt: M('shoyu ramen in a deep Japanese ceramic bowl, crystal-clear amber broth with drops of black garlic oil on the surface, three thin chashu pork belly slices, soft-boiled soy-marinated egg halved to reveal a jammy orange yolk, nori sheet, bamboo shoots, spring onions') },

  { slug: 'miso-caramel-tart',
    prompt: D('miso caramel tart with deeply glossy dark amber filling in a perfectly baked golden pastry shell with fluted edges, large flaky sea salt crystals catching the light, a cross-section slice showing the thick dense caramel layer, patisserie-quality precision') },

  { slug: 'bao',
    prompt: M('Taiwanese gua bao steamed buns, pillowy soft white bao folded around braised pork belly with tender fat layers visible, pickled mustard greens, crushed roasted peanuts, fresh coriander, bamboo steamer in the background') },

  { slug: 'opera-cake',
    prompt: D('classic French opera cake slice showing six razor-thin perfectly defined alternating layers — almond joconde sponge, coffee buttercream, dark chocolate ganache — immaculate straight cut faces, mirror-glaze chocolate top, a tiny gold leaf fleck, patisserie perfection') },

  { slug: 'korean-fried-chicken',
    prompt: M('Korean fried chicken pieces with shatteringly crispy double-fried coating glazed in sticky glossy gochujang sweet-spicy sauce, sesame seeds and finely sliced spring onion, small dish of yellow pickled daikon beside, vivid contrasting colours') },

  { slug: 'hotteok',
    prompt: D('Korean hotteok sweet pancakes golden-brown on a cast iron griddle, one cut in half with molten brown sugar cinnamon and walnut filling pouring out dramatically, cinnamon sugar dusting, warm and inviting') },

  // Phase 4
  { slug: 'dal-makhani',
    prompt: M('dal makhani in a black stone pot, rich deep burgundy-brown slow-cooked whole black urad lentils in butter and cream, white cream swirl on top, fresh coriander, buttery garlic naan alongside, ghee glistening on the surface') },

  { slug: 'gulab-jamun',
    prompt: D('golden-brown gulab jamun spheres soaking in fragrant rose water cardamom saffron sugar syrup in a white ceramic bowl, glistening in amber syrup, a few split open showing soft interior, crushed pistachios and dried rose petals as garnish') },

  { slug: 'rogan-josh',
    prompt: M('Kashmiri rogan josh in a copper karahi, deep mahogany-red slow-braised lamb shoulder pieces in an aromatic Kashmiri chili gravy, whole dried red chilies and bay leaves visible, fresh coriander, white basmati rice alongside') },

  { slug: 'kulfi',
    prompt: D('Indian kulfi on traditional conical moulds, dense creamy texture with pistachio and saffron specks, ivory and green varieties together, surrounded by falooda rose vermicelli and basil seeds in rose milk, crushed pistachios and a fresh rose petal') },

  { slug: 'chole-bhature',
    prompt: M('Punjabi chole bhature, an enormous golden puffed deep-fried bhatura bread dramatically billowing, alongside deep dark spiced chickpea chole, raw onion rings sliced green chili and lemon wedge, Delhi street food energy') },

  { slug: 'halwa',
    prompt: D('suji halwa semolina pudding in an earthen clay pot, rich deep golden-orange colour from pure desi ghee and saffron strands, smooth glossy texture, garnished with golden cashews plump raisins and slivered almonds, a green cardamom pod') },

  { slug: 'lebanese-mezze',
    prompt: M('abundant Lebanese mezze spread on a large wooden board, multiple small ceramic plates of hummus drizzled with olive oil and paprika, golden falafel, fresh tabbouleh, smoky baba ganoush, warm pita bread, olives, an abundant feast') },

  { slug: 'baklava',
    prompt: D('Lebanese baklava diamond-shaped pieces soaked in honey and orange blossom syrup on a silver platter, shatteringly crispy golden phyllo layers visible from the side, ground pistachios and walnuts filling, glistening in honey, some pieces stacked to show cross-section layering') },

  { slug: 'pad-thai',
    prompt: M('Pad Thai in a wide wok, stir-fried flat rice noodles with large prawns and egg ribbons, bean sprouts and spring onion, tamarind and fish sauce glaze coating every translucent noodle, crushed roasted peanuts generously scattered, lime wedge and dried chili on the side') },

  { slug: 'mango-sticky-rice',
    prompt: D('Thai mango sticky rice, perfectly ripe bright yellow mango cheeks sliced and fanned beside fragrant coconut milk jasmine sticky rice, thick sweet-salty coconut cream drizzled over, toasted sesame seeds, a single fresh mint leaf, tropical elegance') },

  { slug: 'butter-chicken',
    prompt: M('Indian murgh makhani butter chicken in a wide shallow bowl, velvety smooth deep saffron-orange tomato cream sauce with a glossy sheen, tender tandoor-charred chicken pieces, thin cream swirl, fresh coriander, charred garlic naan on the side') },

  { slug: 'churros',
    prompt: D('freshly fried Spanish churros deep golden crispy ridged dough sticks, dusted generously with cinnamon sugar, accompanied by a small ceramic cup of thick dark chocolate dipping sauce, a cloud of icing sugar, crispy ridges catching the light') },

  { slug: 'lamb-nihari',
    prompt: M('lamb nihari overnight stew in a clay pot, deeply concentrated dark mahogany bone broth with a glistening oil layer, fall-off-the-bone lamb shank pieces, fine julienne fresh ginger and sliced green chili garnish, fresh coriander, sheermal flatbread alongside') },

  { slug: 'madeleines',
    prompt: D('French madeleines freshly unmolded, characteristic hump on the plain side, beautiful shell-pattern grooves on the golden-brown underside, light lemon and orange blossom sponge colour, arranged on a wire rack with a fine veil of icing sugar, one broken to show airy crumb') },

  { slug: 'ceviche',
    prompt: M("Peruvian ceviche with white fish cubes cured in leche de tigre citrus juice, thin red onion rings, aji amarillo chili, toasted cancha corn kernels, sweet potato slices, fresh coriander, bright acidic colours in a wide low bowl, the fish turned opaque white by the acid") },

  { slug: 'tres-leches',
    prompt: D('tres leches cake slice on a white plate, incredibly moist white sponge soaked in three milks, topped with freshly whipped cream rosettes, a light dusting of cinnamon, a maraschino cherry on top, a small pool of three-milk liquid visible under the slice') },
];

// ─── HTTP helpers ─────────────────────────────────────────────────────────────

function hordePost(path, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = httpsRequest(
      { hostname: HORDE, path: `/api/v2${path}`, method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload), 'apikey': KEY, 'Client-Agent': 'lardoise:1.0' } },
      (res) => { let d = ''; res.on('data', (c) => d += c); res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(new Error(d.slice(0, 300))); } }); }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function hordeGet(path) {
  return new Promise((resolve, reject) => {
    httpsRequest(
      { hostname: HORDE, path: `/api/v2${path}`, method: 'GET',
        headers: { 'apikey': KEY, 'Client-Agent': 'lardoise:1.0' } },
      (res) => { let d = ''; res.on('data', (c) => d += c); res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(new Error(d.slice(0, 300))); } }); }
    ).on('error', reject).end();
  });
}

function downloadUrl(url, filepath) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Download timeout 60s')), 60_000);
    httpsGet(url, (res) => {
      if (res.statusCode !== 200) {
        clearTimeout(timer);
        res.resume();
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const file = createWriteStream(filepath);
      res.pipe(file);
      file.on('finish', () => { clearTimeout(timer); file.close(resolve); });
      file.on('error', (e) => { clearTimeout(timer); reject(e); });
    }).on('error', (e) => { clearTimeout(timer); reject(e); });
  });
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

function updateMdxImage(slug, localPath) {
  const p = join(MDX_DIR, `${slug}.mdx`);
  if (!existsSync(p)) { console.warn(`  ⚠  no MDX: ${slug}.mdx`); return; }
  const src = readFileSync(p, 'utf-8');
  const out = src.replace(/^image:.*$/m, `image: ${localPath}`);
  if (out !== src) writeFileSync(p, out, 'utf-8');
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const pending = RECIPES.filter((r) => !existsSync(join(OUT_DIR, `${r.slug}.webp`)));
  const skipped = RECIPES.length - pending.length;

  if (skipped) console.log(`\nSkipping ${skipped} already-downloaded images.`);
  if (!pending.length) {
    console.log('All done. Re-writing MDX frontmatter.\n');
    RECIPES.forEach((r) => updateMdxImage(r.slug, `/images/recipes/${r.slug}.webp`));
    return;
  }

  console.log(`\nL'Ardoise image generation`);
  console.log(`Model  : ${MODEL}`);
  console.log(`Jobs   : ${pending.length}\n`);

  // ── Submit all jobs ──
  const jobs = [];
  for (const recipe of pending) {
    try {
      const res = await hordePost('/generate/async', {
        prompt: recipe.prompt,
        negative_prompt: NEG,
        params: { width: 768, height: 512, steps: 28, sampler_name: 'k_dpmpp_2m', cfg_scale: 7, n: 1 },
        models: [MODEL],
        r2: true,
      });
      if (!res.id) throw new Error(JSON.stringify(res).slice(0, 200));
      process.stdout.write(`  ↑ queued  ${recipe.slug.padEnd(30)} id:${res.id.slice(0, 8)}\n`);
      jobs.push({ slug: recipe.slug, id: res.id, done: false, failed: false });
    } catch (e) {
      console.error(`  ✗ submit  ${recipe.slug}: ${e.message}`);
    }
    await sleep(350);
  }

  console.log(`\n${jobs.length} jobs queued. Polling every 12 s…\n`);

  let completed = 0;
  const t0 = Date.now();

  while (jobs.some((j) => !j.done && !j.failed)) {
    await sleep(12_000);

    for (const job of jobs.filter((j) => !j.done && !j.failed)) {
      try {
        const check = await hordeGet(`/generate/check/${job.id}`);
        if (check.faulted)   { process.stdout.write(`  ✗ faulted  ${job.slug}\n`); job.failed = true; continue; }
        if (!check.done)     continue;

        const full   = await hordeGet(`/generate/status/${job.id}`);
        const imgUrl = full.generations?.[0]?.img;
        if (!imgUrl) { process.stdout.write(`  ✗ no URL   ${job.slug}\n`); job.failed = true; continue; }

        const fp = join(OUT_DIR, `${job.slug}.webp`);
        await downloadUrl(imgUrl, fp);
        updateMdxImage(job.slug, `/images/recipes/${job.slug}.webp`);
        job.done = true;
        completed++;

        const secs    = Math.round((Date.now() - t0) / 1000);
        const remain  = jobs.filter((j) => !j.done && !j.failed).length;
        process.stdout.write(`  ✓ [${String(completed).padStart(2)}/${jobs.length}] ${job.slug.padEnd(30)} ${secs}s  (${remain} pending)\n`);
      } catch (e) {
        process.stdout.write(`  ! error   ${job.slug}: ${e.message}\n`);
      }
    }
  }

  // Update MDX for files that were already skipped on this run
  RECIPES.filter((r) => !pending.find((p) => p.slug === r.slug))
         .forEach((r) => updateMdxImage(r.slug, `/images/recipes/${r.slug}.webp`));

  const failed = jobs.filter((j) => j.failed).length;
  console.log(`\n────────────────────────────────────`);
  console.log(`Downloaded : ${completed}`);
  console.log(`Skipped    : ${skipped}`);
  console.log(`Failed     : ${failed}`);
  console.log(`Total time : ${Math.round((Date.now() - t0) / 60000)} min`);
  console.log(`────────────────────────────────────\n`);
  if (failed) { console.log('Re-run to retry failed images.\n'); jobs.filter((j) => j.failed).forEach((j) => console.log(`  - ${j.slug}`)); }
}

main().catch(console.error);
