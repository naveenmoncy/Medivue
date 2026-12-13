import { siteImages } from "@/data/images";
import { estimateReadingMinutes } from "@/lib/content/format";
import type { ArticleBlock, BlogArticle, ContentAuthor, ContentCategory, MediaImage } from "@/lib/content/types";

// DEMONSTRATION CONTENT. Eight example patient education articles that show how the blog will look.
// They are general health information written for layout and review purposes. They have not been
// reviewed by a Medivue clinician, are not attributed to a named author, and must be reviewed and
// approved by qualified Medivue professionals before anything like them is published as real content.
//
// Featured images are illustrative stock photos already licensed for this site (see
// docs/IMAGE_SOURCES.md); they do not show Medivue staff, patients or clinics.

// The categories match the five areas on the /resources page, so each resource card can open its articles.
export const demoArticleCategories: ContentCategory[] = [
  { slug: "womens-health", name: "Women’s Health", description: "Pelvic health, hormonal health, pregnancy and postnatal recovery." },
  { slug: "physiotherapy-rehabilitation", name: "Physiotherapy and Rehabilitation", description: "Movement, pain and recovery after injury or illness." },
  { slug: "fitness-mobility", name: "Fitness and Mobility", description: "Strength, mobility and conditioning for every age and ability." },
  { slug: "nutrition-healthy-living", name: "Nutrition and Healthy Living", description: "Everyday eating and lifestyle habits that support health." },
  { slug: "healthy-ageing", name: "Healthy Ageing", description: "Staying strong, balanced and independent with age." },
];

const category = (slug: string) => {
  const match = demoArticleCategories.find((item) => item.slug === slug);
  if (!match) throw new Error(`Unknown demo article category: ${slug}`);
  return match;
};

const placeholderAuthor: ContentAuthor = { name: "Medivue Clinical Team", role: "Author to be confirmed", isPlaceholder: true };

const illustrative = (image: MediaImage, objectPosition?: string): MediaImage => ({
  ...image,
  ...(objectPosition ? { objectPosition } : {}),
  credit: "Illustrative stock photo",
});

type DemoArticleInput = Omit<BlogArticle, "readingMinutes" | "author" | "review" | "isDemo">;

const article = (input: DemoArticleInput): BlogArticle => ({
  ...input,
  readingMinutes: estimateReadingMinutes(input.body),
  author: placeholderAuthor,
  review: { status: "awaiting-review" },
  isDemo: true,
});

const p = (text: string): ArticleBlock => ({ type: "paragraph", text });
const h = (text: string): ArticleBlock => ({ type: "heading", text });
const list = (...items: string[]): ArticleBlock => ({ type: "list", items });

export const demoArticles: BlogArticle[] = [
  article({
    id: "demo-article-pcos",
    slug: "understanding-pcos-and-its-impact-on-womens-health",
    title: "Understanding PCOS and Its Impact on Women’s Health",
    excerpt: "Polycystic ovary syndrome is a common hormonal condition. Learn about its signs, how it can affect wider health, and the kinds of support that are available.",
    category: category("womens-health"),
    publishedAt: "2026-12-04",
    image: illustrative(siteImages.womensHealth, "center 35%"),
    featured: true,
    tags: ["PCOS", "hormones", "periods", "metabolic health"],
    body: [
      p("Polycystic ovary syndrome (PCOS) is one of the most common hormonal conditions affecting women of reproductive age. It affects how the ovaries work, and it can influence periods, skin, hair, weight, mood and long-term health. Because its signs vary so much from person to person, many people live with PCOS for years before it is recognised."),
      h("Common signs of PCOS"),
      p("No single test confirms PCOS. Doctors usually look for a combination of features and rule out other conditions that can cause similar symptoms. Common signs include:"),
      list(
        "Irregular, infrequent or absent periods",
        "Signs of higher levels of androgens, such as excess facial or body hair, acne or thinning scalp hair",
        "Many small follicles on the ovaries, seen on an ultrasound scan",
        "Difficulty managing weight, although PCOS also affects people of every body size",
      ),
      h("How PCOS can affect wider health"),
      p("PCOS is often linked with insulin resistance, where the body needs more insulin to keep blood sugar in a healthy range. Over time this can raise the risk of type 2 diabetes and other metabolic conditions, which is why regular health checks are often recommended. Some people with PCOS also find it harder to become pregnant, and many describe effects on mood, confidence and sleep."),
      h("Support and management"),
      p("There is no single treatment for PCOS. Management is usually tailored to the symptoms that matter most to each person, and it may involve doctors, dietitians, physiotherapists and exercise professionals working together. Regular physical activity and balanced eating habits are commonly recommended as part of a wider plan, alongside any medical treatment a doctor advises."),
      h("When to speak to a healthcare professional"),
      p("Consider speaking to a doctor if your periods are irregular or have stopped, if you notice new hair growth or persistent acne, or if you have concerns about fertility. An assessment can help find the cause of your symptoms and the support that suits you."),
    ],
  }),
  article({
    id: "demo-article-pelvic-floor",
    slug: "understanding-pelvic-floor-health",
    title: "Understanding Pelvic Floor Health",
    excerpt: "The pelvic floor supports the bladder, bowel and womb. Find out what it does, what can affect it, and why symptoms such as leaking are worth talking about.",
    category: category("womens-health"),
    publishedAt: "2026-11-27",
    image: illustrative(siteImages.prenatalExercise, "center 40%"),
    tags: ["pelvic floor", "pregnancy", "postnatal", "continence"],
    body: [
      p("The pelvic floor is a group of muscles and connective tissue that stretches like a supportive sling across the base of the pelvis. It helps hold the bladder, bowel and womb in place, plays a part in bladder and bowel control and sexual function, and works with the deep abdominal and back muscles to support the trunk."),
      h("What can affect the pelvic floor"),
      p("Pelvic floor problems can affect anyone, but some life stages and activities place it under more strain. These include:"),
      list(
        "Pregnancy and childbirth",
        "Hormonal changes around menopause",
        "Long-term constipation or straining",
        "A persistent cough",
        "Repeated heavy lifting or high-impact exercise",
      ),
      h("Signs worth paying attention to"),
      p("Common symptoms include leaking urine when coughing, sneezing, laughing or exercising, a sudden urgent need to pass urine, difficulty controlling wind, a feeling of heaviness or dragging in the pelvis, and pelvic or intimate pain. These symptoms are common, but they are not something you simply have to accept."),
      h("Pelvic floor exercises"),
      p("Pelvic floor muscle exercises are widely recommended, but technique matters, and many people find it hard to tell whether they are doing them correctly. Some people have pelvic floor muscles that are too tense rather than weak, and for them strengthening exercises alone may not be the right approach. A pelvic health physiotherapist can assess how the muscles are working and suggest exercises that suit the individual."),
      h("When to speak to a healthcare professional"),
      p("Speak to a healthcare professional if you have any of the symptoms above, particularly if they affect your daily life, exercise or confidence. Seek prompt medical advice for new pelvic pain, bleeding outside your usual periods or a sudden change in bladder or bowel habits."),
    ],
  }),
  article({
    id: "demo-article-lower-back-pain",
    slug: "common-causes-of-lower-back-pain",
    title: "Common Causes of Lower Back Pain",
    excerpt: "Lower back pain is very common and usually not caused by serious damage. Learn about everyday causes, what generally helps, and the warning signs that need urgent care.",
    category: category("physiotherapy-rehabilitation"),
    publishedAt: "2026-11-19",
    image: illustrative(siteImages.legRehabilitation, "center 20%"),
    tags: ["back pain", "sciatica", "spine", "lifting"],
    body: [
      p("Most people experience lower back pain at some point in their lives. It can be worrying, especially when it is severe, but in most cases it is not caused by serious damage to the spine. For many people an episode of back pain eases within a few weeks, although some find that it returns or lasts longer."),
      h("Everyday causes and contributing factors"),
      p("Back pain often has more than one cause. Common contributors include:"),
      list(
        "Strain of the muscles or ligaments, for example after lifting, twisting or an unaccustomed activity",
        "Long periods of sitting or staying in one position",
        "Reduced general fitness or strength",
        "Age-related changes in the spine, which are common and often cause no symptoms at all",
        "Irritation of a nerve, which can cause pain spreading into the leg (often called sciatica)",
        "Stress, poor sleep and low mood, which can make pain feel worse",
      ),
      h("What generally helps"),
      p("Staying gently active and continuing with everyday activities as far as possible is generally recommended over long periods of bed rest. Changing position regularly, walking and gradually returning to normal activities can all be part of recovery. A physiotherapist can assess what may be contributing to your pain and suggest a plan that suits you."),
      { type: "callout", title: "Seek urgent medical care if you have back pain with:", text: "numbness or tingling around the genitals or buttocks, difficulty passing urine or loss of bladder or bowel control, new weakness in the legs, a fever or feeling generally unwell, pain after a significant fall or accident, or unexplained weight loss." },
      h("When to speak to a healthcare professional"),
      p("Book an assessment if your pain is not easing after a few weeks, keeps returning, is getting worse, or is stopping you from working, sleeping or doing the things you enjoy."),
    ],
  }),
  article({
    id: "demo-article-posture",
    slug: "why-posture-matters-for-your-spine",
    title: "Why Posture Matters for Your Spine",
    excerpt: "There is no single perfect posture. Find out why moving often matters more than sitting perfectly still, with practical tips for desks, phones and long days.",
    category: category("physiotherapy-rehabilitation"),
    publishedAt: "2026-11-11",
    image: illustrative(siteImages.postureGuidance),
    tags: ["posture", "desk work", "neck pain", "spine"],
    body: [
      p("Posture is often described as something to get right or wrong, but the spine is designed to move. Rather than one perfect position, a more helpful idea is that the best posture is often the next one: changing position regularly through the day tends to matter more than holding any single position for hours."),
      h("Why long periods in one position can feel uncomfortable"),
      p("When we stay still for a long time, whether sitting at a desk, looking down at a phone or standing in one place, some muscles and joints work continuously while others do very little. Many people notice stiffness or aching in the neck, shoulders or lower back as a result. These feelings are common and are usually a signal to move rather than a sign of damage."),
      h("Practical tips for desk work"),
      list(
        "Set the top of your screen at about eye level, so you are not looking down for long periods",
        "Keep your feet supported on the floor or a footrest",
        "Sit close enough to the desk that your elbows can stay near your sides",
        "Stand up, stretch or walk for a few minutes every 30 to 60 minutes",
        "Vary tasks, for example by taking phone calls standing up",
      ),
      h("Phones and tablets"),
      p("Looking down at a phone for long stretches can leave the neck and upper back feeling tired. Holding the device a little higher, supporting your arms and taking regular breaks can make long sessions more comfortable."),
      h("Strength and mobility help too"),
      p("General strength and mobility make it easier to hold comfortable positions and to change between them. Regular activity that you enjoy, such as walking, swimming or guided exercise, supports this."),
      h("When to speak to a healthcare professional"),
      p("If neck or back discomfort persists, keeps returning or comes with numbness, tingling or weakness in the arms or legs, a physiotherapist can assess the cause and suggest changes that suit your work and daily routine."),
    ],
  }),
  article({
    id: "demo-article-neuro-rehab",
    slug: "understanding-neurological-rehabilitation",
    title: "Understanding Neurological Rehabilitation",
    excerpt: "Neurological rehabilitation supports people living with conditions of the brain, spinal cord and nerves. Learn who it helps, who is involved, and what sessions can include.",
    category: category("physiotherapy-rehabilitation"),
    publishedAt: "2026-11-03",
    image: illustrative(siteImages.areaNeurological),
    tags: ["stroke", "Parkinson’s", "multiple sclerosis", "balance", "rehabilitation"],
    body: [
      p("Neurological rehabilitation is specialised support for people living with conditions that affect the brain, spinal cord or nerves. Its aim is to help each person do as much as they can for themselves, in the way that matters most to them, whether that is walking around the home, returning to work or communicating with family."),
      h("Who it can help"),
      p("Neurological rehabilitation may be offered to people with conditions such as:"),
      list(
        "Stroke",
        "Parkinson’s disease",
        "Multiple sclerosis",
        "Spinal cord injury",
        "Traumatic brain injury",
        "Conditions affecting the peripheral nerves, such as neuropathy",
      ),
      h("A team approach"),
      p("Rehabilitation is usually provided by a team. Physiotherapists work on movement, balance, strength and walking. Occupational therapists help with everyday activities such as dressing, cooking and getting back to work. Speech and language therapists support communication and swallowing. Doctors, nurses and the person’s family or carers are all part of the picture."),
      h("What sessions may include"),
      list(
        "Practising balance, walking and transfers, such as moving from bed to chair",
        "Exercises for strength, coordination and flexibility",
        "Practising daily tasks in a safe, supported way",
        "Advice on equipment and changes to the home",
        "Guidance for family members and carers",
      ),
      h("Setting goals together"),
      p("Every person’s condition and circumstances are different, so rehabilitation plans are built around individual goals agreed with the person and their family. Progress varies widely, and plans are reviewed and adjusted over time."),
      h("When to speak to a healthcare professional"),
      p("If you or someone you care for is living with a neurological condition and finding everyday activities harder, speak to your doctor or a rehabilitation professional about an assessment. Seek emergency help immediately for sudden signs of a stroke, such as facial drooping, arm weakness or difficulty speaking."),
    ],
  }),
  article({
    id: "demo-article-strength-mobility",
    slug: "the-importance-of-strength-and-mobility-training",
    title: "The Importance of Strength and Mobility Training",
    excerpt: "Strength and mobility support almost everything we do, from climbing stairs to carrying shopping. Learn what each means and how to start safely.",
    category: category("fitness-mobility"),
    publishedAt: "2026-10-27",
    image: illustrative(siteImages.guidedStrengthExercise, "center 35%"),
    tags: ["strength training", "mobility", "exercise", "fitness"],
    body: [
      p("Strength and mobility are the foundations of everyday movement. Strength is the ability of your muscles to produce force, whether you are lifting a child, climbing stairs or getting up from a chair. Mobility is the ability to move your joints comfortably through their range of motion. Together they help us move with confidence at every age."),
      h("Why both matter"),
      p("Muscle strength naturally tends to decline when we are less active, and with age. Regular strength training helps maintain it, and it also supports bone health, balance and general wellbeing. Mobility work helps keep everyday movements, such as reaching overhead or bending to tie a shoelace, comfortable."),
      p("World Health Organization guidelines suggest that adults include muscle-strengthening activities involving the major muscle groups on two or more days a week, alongside regular aerobic activity such as brisk walking."),
      h("Starting safely"),
      list(
        "Start with a level that feels manageable and build up gradually",
        "Focus on good technique before adding weight or repetitions",
        "Bodyweight exercises such as sit-to-stands, wall push-ups and step-ups are a good starting point",
        "Allow rest days so your body can recover",
        "Mild muscle soreness a day or two after a new exercise is common; sharp or worsening pain is a signal to stop",
      ),
      h("Adding mobility to your routine"),
      p("Gentle movements that take your joints through a comfortable range, such as shoulder circles, hip swings and spine rotations, can be done as a warm-up or on their own. Little and often tends to work well."),
      h("When to speak to a healthcare professional"),
      p("If you have a health condition, are recovering from an injury or surgery, are pregnant, or have not exercised for a long time, speak to a doctor or physiotherapist before starting a new programme. They can suggest exercises that suit your health and goals."),
    ],
  }),
  article({
    id: "demo-article-healthy-eating",
    slug: "building-sustainable-healthy-eating-habits",
    title: "Building Sustainable Healthy Eating Habits",
    excerpt: "Lasting changes to eating habits tend to come from small, realistic steps rather than strict diets. Here are practical ideas for building a balanced routine.",
    category: category("nutrition-healthy-living"),
    publishedAt: "2026-10-20",
    image: illustrative(siteImages.nutrition, "center 45%"),
    tags: ["nutrition", "healthy eating", "habits", "meal planning"],
    body: [
      p("Healthy eating does not have to mean strict rules or giving up the foods you enjoy. Habits that last are usually built from small, realistic changes that fit your culture, budget, family and daily routine. Consistency over time matters far more than eating perfectly every day."),
      h("Building a balanced plate"),
      p("A simple way to think about balance is to fill about half your plate with vegetables and fruit, a quarter with protein foods such as fish, eggs, pulses, lentils or lean meat, and a quarter with grains or starchy foods, choosing whole grains where you can. Familiar local foods can be part of a balanced plate."),
      h("Small changes that add up"),
      list(
        "Add an extra portion of vegetables to one meal each day",
        "Drink water regularly through the day",
        "Eat at regular times, so you are less likely to reach for snacks when very hungry",
        "Plan a few meals ahead for busy days",
        "Notice portion sizes and eat slowly, without screens where possible",
        "Keep sugary drinks, fried snacks and highly processed foods for occasional enjoyment",
      ),
      h("Making it last"),
      p("Try changing one or two habits at a time and give each a few weeks before adding another. Expect some days to go differently from plan; returning to your routine the next day is part of a sustainable approach."),
      h("When to speak to a healthcare professional"),
      p("Nutritional needs vary. If you have a health condition such as diabetes, kidney disease or high blood pressure, are pregnant or breastfeeding, have food allergies, or are concerned about your weight or appetite, a qualified dietitian or your doctor can give advice that suits you."),
    ],
  }),
  article({
    id: "demo-article-healthy-ageing",
    slug: "maintaining-mobility-and-independence-as-we-age",
    title: "Maintaining Mobility and Independence as We Age",
    excerpt: "Staying active, strong and steady on your feet helps with everyday independence. Learn about balance, strength, home safety and when to ask for support.",
    category: category("healthy-ageing"),
    publishedAt: "2026-10-13",
    image: illustrative(siteImages.elderCare),
    tags: ["healthy ageing", "balance", "falls", "independence", "older adults"],
    body: [
      p("Being able to move around the home, get out and about and look after yourself are important parts of independence. Some changes in strength and balance are common with age, but staying active can help people keep doing the things that matter to them for longer."),
      h("Strength and balance"),
      p("Strong leg muscles make it easier to climb stairs, get up from a chair and recover if you trip. Good balance helps you stay steady when walking, turning or reaching. World Health Organization guidelines recommend that older adults include activities that challenge balance and build strength on three or more days a week, to help prevent falls."),
      list(
        "Walking regularly, at a pace that feels comfortable",
        "Practising standing up from a chair without using your hands, if it is safe to do so",
        "Standing on one leg while holding a steady support, such as a kitchen counter",
        "Joining a supervised exercise or balance class",
      ),
      h("Making the home safer"),
      list(
        "Keep rooms and stairways well lit, including at night",
        "Remove loose rugs and clutter from walkways",
        "Consider grab rails in the bathroom and by steps",
        "Wear well-fitting, supportive footwear indoors and out",
      ),
      h("Other things that help"),
      p("Regular eye and hearing checks, a review of medicines with a doctor or pharmacist, and staying socially connected all support independence. Walking aids can help some people move more confidently, and it is best to get advice on choosing and using them correctly."),
      h("When to speak to a healthcare professional"),
      p("Speak to a doctor or physiotherapist if you have had a fall, feel unsteady or dizzy, are finding it harder to walk or manage stairs, or are worried about losing confidence when moving around. An assessment can identify what may help."),
    ],
  }),
];
