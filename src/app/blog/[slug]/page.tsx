import { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ArrowRight, User } from "lucide-react";

const blogPosts: Record<
    string,
    {
        title: string;
        category: string;
        date: string;
        readTime: string;
        author: string;
        content: string;
    }
> = {
    "5-exercises-for-lower-back-pain": {
        title: "5 Simple Exercises to Relieve Lower Back Pain at Home",
        category: "Pain Management",
        date: "2025-01-12",
        readTime: "5 min read",
        author: "Dr. Sarah Ahmed, DPT",
        content: `
Lower back pain is one of the most common health complaints in Pakistan, affecting people of all ages — from office workers in Lahore to farmers in Punjab. The good news? Many cases of lower back pain can be significantly improved with simple, daily exercises.

## Why Exercise Helps

When your back hurts, the last thing you might want to do is move. But research consistently shows that gentle, targeted exercise is one of the most effective treatments for lower back pain. Movement increases blood flow, reduces stiffness, and strengthens the muscles that support your spine.

## The 5 Exercises

### 1. Cat-Cow Stretch
Get on your hands and knees. Arch your back up (cat), then let it drop down (cow). Repeat 10 times. This gentle movement loosens up the entire spine and relieves tension.

### 2. Knee-to-Chest Stretch
Lie on your back. Pull one knee toward your chest, hold for 20 seconds, then switch. Do 3 repetitions per side. This stretch targets the lower back and hip flexors.

### 3. Pelvic Tilts
Lie on your back with knees bent. Tighten your core and press your lower back flat against the floor. Hold for 5 seconds, release. Do 10 reps. This strengthens your core — your back's best support system.

### 4. Bird-Dog
From hands and knees, extend your right arm and left leg simultaneously. Hold for 5 seconds, return. Alternate sides. Do 8 reps per side. This builds core stability and balance.

### 5. Child's Pose
From a kneeling position, sit back on your heels and stretch your arms forward on the floor. Hold for 30 seconds. This is a beautiful stretch for the entire back and provides instant relief.

## When to See a Physiotherapist

If your back pain persists for more than 2 weeks despite exercise, or if you experience numbness, tingling, or weakness in your legs, it's time to see a professional. PhysioReach therapists can visit your home and create a personalized recovery plan.

## The Bottom Line

Consistency is key. Do these exercises daily — even just 10 minutes a morning — and you'll likely notice significant improvement within 2-3 weeks. For persistent pain, our home-visit physiotherapists are just a booking away.
        `,
    },
    "benefits-of-home-physiotherapy": {
        title: "Why Home Physiotherapy Is the Future of Recovery",
        category: "Home Care",
        date: "2025-01-08",
        readTime: "4 min read",
        author: "PhysioReach Team",
        content: `
The traditional model of physiotherapy — driving to a clinic, waiting in a queue, getting treated in a shared space — is rapidly being replaced by a more patient-centric approach: home-based physiotherapy.

## The Problem with Clinic Visits

For many patients in Pakistan, getting to a physiotherapy clinic is half the battle. Consider the elderly patient with a hip replacement who needs to climb into a car, navigate traffic in Karachi, and then walk into a clinic — all before treatment even begins. By the time they get home, they're exhausted.

## Why Home Physiotherapy Works Better

### 1. Better Compliance
Studies show that patients receiving home-based physiotherapy are 40% more likely to complete their full treatment plan compared to those attending clinics.

### 2. Familiar Environment
Patients are more relaxed at home. This means less muscle tension, better participation in exercises, and more honest communication with their therapist about pain levels.

### 3. Real-World Assessment
When a therapist visits your home, they can assess your actual living environment — your bed height, chair ergonomics, staircase layout — and make practical recommendations you'll actually use.

### 4. No Travel Stress
This is especially important for post-surgery patients, elderly individuals, and those with mobility limitations.

### 5. Flexible Scheduling
Home physiotherapy services like PhysioReach offer morning, afternoon, and evening slots — making it easy to fit treatment around your life, not the other way around.

## Is Home Physiotherapy as Effective?

Absolutely. A 2023 meta-analysis published in the Journal of Physiotherapy found no significant difference in outcomes between home-based and clinic-based physiotherapy for most conditions. In some cases — particularly for elderly patients and post-surgical recovery — home-based care actually produced better results.

## The PhysioReach Approach

At PhysioReach, our therapists bring all necessary equipment to your doorstep. From resistance bands to TENS machines, we ensure you receive the same quality of care you'd get in any top clinic — minus the hassle.

Book your first home session today and experience the difference.
        `,
    },
    "post-surgery-recovery-tips": {
        title: "10 Tips for a Faster Post-Surgery Recovery",
        category: "Recovery",
        date: "2025-01-03",
        readTime: "6 min read",
        author: "Dr. Ahmed Raza, DPT",
        content: `
Surgery is just the beginning of your recovery journey. What you do in the days and weeks after surgery plays a critical role in how quickly and completely you heal.

## 10 Recovery Tips

### 1. Follow Your Doctor's Instructions
This seems obvious, but many patients deviate from post-op guidelines. If your surgeon says no weight-bearing for 6 weeks, they mean it.

### 2. Start Physiotherapy Early
Early mobilization is key. Research shows that patients who begin physiotherapy within the first week after surgery recover significantly faster. PhysioReach can start home sessions as soon as your surgeon clears you.

### 3. Stay Hydrated
Water is essential for tissue healing. Aim for at least 8-10 glasses daily. In Pakistan's hot climate, you may need even more.

### 4. Eat Protein-Rich Foods
Your body needs protein to repair tissues. Include eggs, chicken, lentils (daal), yogurt, and fish in your diet.

### 5. Get Enough Sleep
Your body does most of its healing during sleep. Aim for 7-9 hours per night. If pain is disrupting your sleep, talk to your doctor about pain management options.

### 6. Don't Skip Exercises
Your physiotherapist will give you home exercises between sessions. These aren't optional — they're essential for recovery. Set reminders if needed.

### 7. Manage Pain Proactively
Don't wait until pain becomes unbearable. Take prescribed medications on schedule and use ice/heat as recommended by your therapist.

### 8. Watch for Warning Signs
Contact your doctor immediately if you notice: increased swelling, redness, drainage from the incision, fever, or sudden severe pain.

### 9. Be Patient
Recovery takes time. Set realistic expectations and celebrate small milestones — like bending your knee an extra 5 degrees or walking a few more steps.

### 10. Invest in Proper Physiotherapy
Generic exercises from YouTube won't give you a personalized recovery plan. A qualified physiotherapist will adapt your treatment based on your specific surgery, health status, and recovery goals.

## Final Thoughts

Post-surgery recovery is a marathon, not a sprint. With the right support — including professional home-based physiotherapy — you can achieve the best possible outcome. PhysioReach therapists follow surgeon-approved protocols and bring expert care right to your doorstep.
        `,
    },
    "desk-ergonomics-guide-pakistan": {
        title: "The Complete Desk Ergonomics Guide for Pakistani Professionals",
        category: "Ergonomics",
        date: "2024-12-28",
        readTime: "7 min read",
        author: "Dr. Fatima Noor, DPT",
        content: `
With the rise of IT companies, remote work, and freelancing in Pakistan, millions of professionals now spend 8-12 hours a day at a desk. Unfortunately, most workstations in Pakistan aren't set up correctly — leading to widespread neck pain, back pain, and wrist problems.

## The Cost of Bad Ergonomics

Poor desk ergonomics doesn't just cause discomfort — it leads to chronic conditions like cervical spondylosis, carpal tunnel syndrome, and lumbar disc problems. In Pakistan, we're seeing these conditions in increasingly younger patients.

## Your 7-Point Ergonomic Setup

### 1. Monitor Height
Your screen should be at arm's length away, with the top of the screen at eye level. If you're using a laptop, invest in a laptop stand (available for PKR 500-2,000 on Daraz).

### 2. Chair Height
Your feet should be flat on the floor with knees bent at 90 degrees. If your chair is too high, use a footrest. If too low, add a cushion.

### 3. Keyboard and Mouse
Your elbows should be at 90 degrees when typing. Wrists should be straight, not angled up or down. A wrist rest can help.

### 4. Back Support
Your lower back should be supported by your chair's lumbar curve. If your chair lacks this, roll up a towel and place it behind your lower back.

### 5. Lighting
Avoid screen glare by positioning your monitor perpendicular to windows. Use task lighting instead of overhead fluorescent lights.

### 6. The 20-20-20 Rule
Every 20 minutes, look at something 20 feet away for 20 seconds. This prevents eye strain.

### 7. Movement Breaks
Set a timer to stand and stretch every 30-45 minutes. Even a 2-minute walk makes a difference.

## Desk Exercises You Can Do Right Now

1. **Neck rolls** — Slowly roll your head in circles, 5 times each direction
2. **Shoulder shrugs** — Raise shoulders to ears, hold 5 seconds, release. 10 reps.
3. **Wrist circles** — Rotate each wrist 10 times clockwise and counterclockwise
4. **Seated spinal twist** — Twist your torso to each side, hold 15 seconds

## Get a Professional Assessment

If you're experiencing persistent pain from desk work, a PhysioReach ergonomics assessment (starting at PKR 2,000) can identify exactly what's causing your issues and provide a customized solution. Our therapists visit your workspace and optimize everything on the spot.
        `,
    },
    "when-to-see-a-physiotherapist": {
        title: "When Should You See a Physiotherapist? 8 Warning Signs",
        category: "General Health",
        date: "2024-12-22",
        readTime: "4 min read",
        author: "PhysioReach Team",
        content: `
Many Pakistanis only consider physiotherapy as a last resort — after months or even years of pain. But early intervention can prevent minor issues from becoming chronic problems.

## 8 Signs You Need a Physiotherapist

### 1. Pain That Won't Go Away
If you've had pain in any joint or muscle for more than 2 weeks, it's not going to fix itself. See a physiotherapist before it worsens.

### 2. Pain That Gets Worse with Activity
If walking, climbing stairs, or lifting things makes your pain worse, this is your body telling you something is wrong mechanically.

### 3. Numbness or Tingling
Feelings of "pins and needles" in your arms or legs could indicate nerve compression. This needs professional assessment.

### 4. Reduced Range of Motion
If you can't turn your neck fully, can't bend down to tie your shoes, or can't reach overhead — you're losing mobility that a therapist can help restore.

### 5. Balance Problems
Frequent stumbling or feeling unsteady on your feet, especially in older adults, is a serious fall risk. Physiotherapy includes balance training.

### 6. Pain After Sitting or Sleeping
If you wake up stiff and sore, or if sitting for 30 minutes causes pain, your body has a postural or alignment issue that needs addressing.

### 7. Recurring Injury
If you keep spraining the same ankle or pulling the same muscle, there's an underlying weakness or imbalance. A physiotherapist can identify and fix it.

### 8. Post-Surgery
If you've had any musculoskeletal surgery, physiotherapy isn't optional — it's essential for optimal recovery.

## The Bottom Line

Don't wait for pain to become your normal. PhysioReach makes it easy to see a qualified physiotherapist — they come to your home, saving you the trip. Early treatment means faster recovery and lower costs.
        `,
    },
    "cricket-injuries-prevention": {
        title: "Common Cricket Injuries and How to Prevent Them",
        category: "Sports",
        date: "2024-12-18",
        readTime: "5 min read",
        author: "Dr. Usman Ali, DPT",
        content: `
Cricket isn't just a sport in Pakistan — it's a religion. From gully cricket to international matches, millions play regularly. But with all that batting, bowling, and fielding comes a high risk of injury.

## Most Common Cricket Injuries

### 1. Hamstring Strains
Fast bowlers and fielders are most at risk. The explosive sprinting and sudden stops in cricket put enormous stress on hamstring muscles.

**Prevention:** Regular hamstring stretches and Nordic hamstring exercises. Always warm up for at least 10 minutes before playing.

### 2. Lower Back Pain (Fast Bowlers)
The bowling action, especially for fast bowlers, puts extreme rotational and compressive forces on the lower back. This is the #1 injury in Pakistani cricket.

**Prevention:** Core strengthening exercises, proper bowling technique coaching, and limiting bowling spells in practice.

### 3. Shoulder Injuries
Throwing from the outfield, bowling, and aggressive batting all stress the shoulder joint. Rotator cuff strains are extremely common.

**Prevention:** Shoulder strengthening exercises (especially external rotation), proper throwing mechanics, and gradual load increase.

### 4. Ankle Sprains
Running between wickets, fielding on uneven grounds (especially in street cricket), and sliding can all cause ankle injuries.

**Prevention:** Ankle stability exercises, proper footwear, and proprioception training.

### 5. Knee Injuries
Batsmen, wicketkeepers, and close fielders are prone to knee problems due to repeated squatting and lunging movements.

**Prevention:** Quadriceps and hamstring strengthening, proper squatting form, and knee stability exercises.

## Warm-Up Routine for Cricket

1. **5 minutes** light jogging
2. **Dynamic stretches** — leg swings, arm circles, torso twists
3. **Sport-specific** — gentle throwing, batting practice at 50% power
4. **Gradually increase** intensity over 10-15 minutes

## When to See a Physiotherapist

If you have a cricket injury that's been bothering you for more than a week, don't push through it. PhysioReach sports physiotherapists can visit your home, assess your injury, and create a recovery plan that gets you back on the pitch safely.

Our therapists understand cricket — many have worked with club and university teams across Pakistan. Book a sports physio session today.
        `,
    },
};

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
    params,
}: {
    params: Params;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts[slug];
    if (!post) return { title: "Post Not Found — PhysioReach Blog" };
    return {
        title: `${post.title} — PhysioReach Blog`,
        description: post.content.slice(0, 160).trim(),
    };
}

export function generateStaticParams() {
    return Object.keys(blogPosts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: { params: Params }) {
    const { slug } = await params;
    const post = blogPosts[slug];

    if (!post) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center text-center px-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-text-primary mb-4">
                        Post Not Found
                    </h1>
                    <Link
                        href="/blog"
                        className="text-primary font-semibold hover:underline"
                    >
                        ← Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    // Simple markdown-like rendering
    const renderContent = (content: string) => {
        const lines = content.trim().split("\n");
        const elements: React.ReactNode[] = [];
        let i = 0;

        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) {
                i++;
                continue;
            }

            if (trimmed.startsWith("## ")) {
                elements.push(
                    <h2
                        key={i}
                        className="text-xl font-serif font-bold text-text-primary mt-8 mb-3"
                    >
                        {trimmed.slice(3)}
                    </h2>,
                );
            } else if (trimmed.startsWith("### ")) {
                elements.push(
                    <h3
                        key={i}
                        className="text-lg font-bold text-text-primary mt-6 mb-2"
                    >
                        {trimmed.slice(4)}
                    </h3>,
                );
            } else if (trimmed.startsWith("**Prevention:**")) {
                elements.push(
                    <p
                        key={i}
                        className="text-sm text-text-secondary mb-3 pl-4 border-l-2 border-primary/30"
                    >
                        <strong className="text-primary">Prevention: </strong>
                        {trimmed.slice(15)}
                    </p>,
                );
            } else if (/^\d+\.\s\*\*/.test(trimmed)) {
                const text = trimmed.replace(/\*\*/g, "");
                elements.push(
                    <p key={i} className="text-text-secondary mb-2 pl-4">
                        {text}
                    </p>,
                );
            } else {
                elements.push(
                    <p
                        key={i}
                        className="text-text-secondary leading-relaxed mb-3"
                    >
                        {trimmed}
                    </p>,
                );
            }
            i++;
        }

        return elements;
    };

    const postSlugs = Object.keys(blogPosts);
    const currentIdx = postSlugs.indexOf(slug);
    const nextSlug = postSlugs[currentIdx + 1];
    const prevSlug = postSlugs[currentIdx - 1];
    const nextPost = nextSlug ? blogPosts[nextSlug] : null;
    const prevPost = prevSlug ? blogPosts[prevSlug] : null;

    return (
        <div className="min-h-screen bg-background">
            <nav className="bg-white border-b border-gray-100 px-4 py-4">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold">P</span>
                        </div>
                        <span className="text-lg font-serif font-bold text-text-primary">
                            Physio<span className="text-primary">Reach</span>
                        </span>
                    </Link>
                    <Link
                        href="/blog"
                        className="text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
                    >
                        <ArrowLeft className="w-4 h-4" /> All Posts
                    </Link>
                </div>
            </nav>

            <article className="max-w-3xl mx-auto px-4 py-10">
                <div className="mb-6">
                    <span className="text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full">
                        {post.category}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-text-primary mb-4 leading-tight">
                    {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-8 pb-8 border-b border-gray-100">
                    <span className="flex items-center gap-1">
                        <User className="w-4 h-4" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.date).toLocaleDateString("en-PK", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                        })}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {post.readTime}
                    </span>
                </div>

                <div className="prose prose-lg max-w-none">
                    {renderContent(post.content)}
                </div>

                {/* CTA */}
                <div className="mt-12 bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-8 text-center">
                    <h3 className="text-xl font-serif font-bold mb-2">
                        Need Professional Help?
                    </h3>
                    <p className="text-white/70 mb-4 text-sm">
                        Our physiotherapists can help you with personalized
                        treatment at home.
                    </p>
                    <Link
                        href="/book"
                        className="inline-flex items-center gap-2 bg-white text-primary px-6 py-2.5 rounded-full font-bold hover:bg-gray-50 transition-all text-sm"
                    >
                        Book a Consultation <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Prev/Next Navigation */}
                <div className="mt-10 grid sm:grid-cols-2 gap-4">
                    {prevPost && (
                        <Link
                            href={`/blog/${prevSlug}`}
                            className="group p-4 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
                        >
                            <span className="text-xs text-text-muted">
                                ← Previous
                            </span>
                            <p className="font-medium text-text-primary group-hover:text-primary transition-colors text-sm mt-1 line-clamp-2">
                                {prevPost.title}
                            </p>
                        </Link>
                    )}
                    {nextPost && (
                        <Link
                            href={`/blog/${nextSlug}`}
                            className="group p-4 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all text-right sm:col-start-2"
                        >
                            <span className="text-xs text-text-muted">
                                Next →
                            </span>
                            <p className="font-medium text-text-primary group-hover:text-primary transition-colors text-sm mt-1 line-clamp-2">
                                {nextPost.title}
                            </p>
                        </Link>
                    )}
                </div>
            </article>
        </div>
    );
}
