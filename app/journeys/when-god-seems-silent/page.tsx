import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JourneyReflection from "@/components/JourneyReflection";

export const metadata: Metadata = {
  title: "When God Seems Silent | The Still Compass",
  description:
    "A Scripture journey through Psalm 13 for seasons of waiting, unanswered prayer, and learning to bring difficult questions before God.",
  alternates: { canonical: "/journeys/when-god-seems-silent" },
  openGraph: {
    title: "When God Seems Silent | The Still Compass",
    description:
      "For the days when you're still praying, but nothing seems to be changing. A Scripture journey through Psalm 13.",
    url: "https://thestillcompass.com/journeys/when-god-seems-silent",
    images: ["/og-image.png"],
    type: "article",
  },
};

const scriptureUrl =
  "https://www.biblegateway.com/passage/?search=Psalm%2013%3A1-6&version=NIV";

const paragraphs = "text-lg leading-8 text-[#23303D]/85";
const heading = "mt-10 text-2xl font-semibold leading-tight text-[#2C3E50] md:text-3xl";

export default function WhenGodSeemsSilentPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F1] text-[#23303D]">
      <SiteHeader />
      <article>
        <header className="border-b border-[#C89B3C]/20 bg-[#FFFDF9]">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C29]">
              Scripture Journey 02 · Psalm 13:1–6
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#2C3E50] md:text-6xl">
              When God Seems Silent
            </h1>
            <p className="mt-6 text-xl leading-9 text-[#23303D]/75 md:text-2xl">
              For the days when you&apos;re still praying, but nothing seems to be changing.
            </p>
            <p className="mt-8 text-sm leading-6 text-[#23303D]/65">
              Read freely. Reflect freely. Save only when it becomes worth saving.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-6 px-6 py-12 md:py-16">
          <section aria-labelledby="opening" className="space-y-5">
            <h2 id="opening" className={heading}>
              When everyone seems to be moving forward but you
            </h2>
            <p className={paragraphs}>Someone gets the opportunity you&apos;ve been waiting for.</p>
            <p className={paragraphs}>
              Someone shares how their prayers were answered. Someone seems to have found direction while
              you&apos;re still trying to figure out your next step.
            </p>
            <p className={paragraphs}>And you&apos;re happy for them.</p>
            <p className={paragraphs}>But there&apos;s a question somewhere beneath that happiness.</p>
            <p className="text-xl italic leading-9 text-[#2C3E50]">What about me, God?</p>
            <p className={paragraphs}>
              Maybe you&apos;ve prayed about the same thing so often that you no longer know what to say.
            </p>
            <p className={paragraphs}>
              You&apos;ve asked. You&apos;ve waited. You&apos;ve tried to trust.
            </p>
            <p className={paragraphs}>And still, nothing seems to be changing.</p>
            <p className={paragraphs}>
              Perhaps you&apos;ve started wondering whether you&apos;ve done something wrong. Whether your
              faith isn&apos;t strong enough. Whether God is disappointed in you.
            </p>
            <p className={paragraphs}>Or perhaps there&apos;s something harder to admit.</p>
            <p className="text-xl italic leading-9 text-[#2C3E50]">God, are You still listening?</p>
            <p className={paragraphs}>
              If you&apos;ve been afraid to ask that question, I want to show you something in Scripture.
              A man who knew God and trusted Him once brought a very similar question before Him.
            </p>
            <p className={paragraphs}>His name was David. And the prayer is Psalm 13.</p>
            <p className="border-l-2 border-[#C89B3C] pl-5 text-xl font-semibold leading-9 text-[#2C3E50]">
              You don&apos;t have to pretend you&apos;re okay to come before God.
            </p>
            <p className={paragraphs}>You can begin with the truth about where you are.</p>
          </section>

          <section aria-labelledby="read" className="space-y-5 pt-4">
            <h2 id="read" className={heading}>1. You&apos;re not the first to ask, &ldquo;How long?&rdquo;</h2>
            <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#FFFDF9] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#A67C29]">
                Begin with Scripture · Psalm 13:1–6
              </p>
              <p className="mt-3 leading-7">Before continuing, read the entire psalm slowly.</p>
              <a
                href={scriptureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full bg-[#2C3E50] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Read Psalm 13 in the NIV (opens new tab)
              </a>
            </div>
            <p className={paragraphs}>Notice how David begins.</p>
            <p className="text-xl italic leading-9 text-[#2C3E50]">How long?</p>
            <p className={paragraphs}>
              He asks a version of that question four times in the opening two verses. Four times.
            </p>
            <p className={paragraphs}>
              David feels forgotten. His heart is troubled. His enemies are pressing against him.
              We aren&apos;t told exactly which events prompted this prayer, but we know that David is deeply distressed.
            </p>
            <p className={paragraphs}>And yet, notice who he is speaking to. God.</p>
            <p className={paragraphs}>
              David isn&apos;t hiding his pain from Him. He&apos;s bringing it directly before Him.
              The Bible calls this kind of prayer <em>lament</em>.
            </p>
            <p className={paragraphs}>
              Lament allows us to bring suffering, grief, confusion, and unanswered questions before God.
              It doesn&apos;t pretend those things aren&apos;t real.
            </p>
            <p className={paragraphs}>
              Sometimes we believe that being faithful means having no doubts, no questions, and no difficult emotions.
              But Psalm 13 challenges that assumption. David&apos;s questions are part of his prayer.
            </p>
            <p className={paragraphs}>
              Perhaps your next prayer doesn&apos;t need to begin with a declaration that everything is fine.
              Perhaps it can begin with what is actually on your heart.
            </p>
          </section>

          <section aria-labelledby="understand" className="space-y-5 pt-4">
            <h2 id="understand" className={heading}>2. When you don&apos;t understand what God is doing</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#A67C29]">Psalm 13:3–4</p>
            <p className={paragraphs}>
              There comes a point when waiting becomes exhausting. It&apos;s not only that nothing has changed.
              It&apos;s that you don&apos;t know why.
            </p>
            <p className={paragraphs}>
              Why did that opportunity disappear? Why hasn&apos;t the relationship healed?
              Why does your future still feel so uncertain? Why does prayer seem different from how it used to feel?
            </p>
            <p className={paragraphs}>
              In the middle of Psalm 13, David asks God to look upon him, answer him, and give him strength.
              He doesn&apos;t pretend his circumstances are unimportant. He asks for help.
            </p>
            <p className={paragraphs}>
              Trusting God doesn&apos;t mean denying that something is wrong.
              And waiting on God doesn&apos;t mean refusing to take appropriate action.
            </p>
            <p className={paragraphs}>
              Sometimes we need to pray and ask for wise counsel. Sometimes we need to have an uncomfortable
              conversation, seek help, or make a responsible decision.
            </p>
            <p className={paragraphs}>
              Psalm 13 doesn&apos;t explain why David was suffering. Not every disappointment is a message
              we need to decode. Not every delay means we&apos;ve failed God. And we cannot confidently explain
              why God has allowed a particular person&apos;s suffering.
            </p>
            <p className="border-l-2 border-[#C89B3C] pl-5 text-xl font-semibold leading-9 text-[#2C3E50]">
              We can trust what Scripture reveals about God&apos;s character without claiming to know everything He is doing.
            </p>
            <p className={paragraphs}>That doesn&apos;t make uncertainty disappear. But it gives us somewhere to bring it.</p>
          </section>

          <section aria-labelledby="trust" className="space-y-5 pt-4">
            <h2 id="trust" className={heading}>3. What if nothing changes tomorrow?</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#A67C29]">Psalm 13:5–6</p>
            <p className={paragraphs}>
              Toward the end of the psalm, David&apos;s words change. He remembers God&apos;s faithful love.
              He speaks of trust. He chooses to sing.
            </p>
            <p className={paragraphs}>
              But the psalm never explicitly says that David&apos;s circumstances changed.
              We don&apos;t know whether his enemies disappeared or whether his immediate troubles ended.
            </p>
            <p className={paragraphs}>
              What we do know is that David has turned toward the God whose faithful love he remembers.
              You might finish reading this journey and still be waiting.
            </p>
            <p className={paragraphs}>
              Psalm 13 isn&apos;t a formula for making painful feelings disappear.
              It shows us how anguish can be brought into prayer, and how remembered truth can become a foundation for trust.
            </p>
            <p className={paragraphs}>
              As Christians, we also look to Jesus. He knew rejection, suffering, and anguish.
              He entered the brokenness of this world rather than remaining distant from it.
              Through His death and resurrection, our hope rests in something greater than a particular outcome we&apos;re waiting for.
            </p>
            <p className="border-l-2 border-[#C89B3C] pl-5 text-xl font-semibold leading-9 text-[#2C3E50]">
              You may not know what tomorrow will bring. But you can continue turning toward the God revealed in Scripture today.
            </p>
          </section>

          <section aria-labelledby="middle" className="space-y-5 pt-4">
            <h2 id="middle" className={heading}>4. Maybe you&apos;re still in the middle</h2>
            <p className={paragraphs}>
              I don&apos;t know what brought you here. Maybe you&apos;re worried about your future,
              watching a relationship fall apart, or praying for someone you love.
              Or maybe you can&apos;t explain what&apos;s wrong. You just feel distant from God.
            </p>
            <p className={paragraphs}>
              I won&apos;t promise that everything is about to change. I can&apos;t make that promise.
              But David brought his questions before God. He asked for help. He remembered God&apos;s faithful love.
              And he continued the conversation.
            </p>
            <p className="text-xl font-semibold leading-9 text-[#2C3E50]">
              You can begin in the middle of the story. Right where you are.
            </p>
          </section>

          <section aria-labelledby="reflect" className="space-y-5 pt-4">
            <h2 id="reflect" className={heading}>5. Let&apos;s talk about what you&apos;re carrying</h2>
            <p className={paragraphs}>
              Take a moment with these questions. You don&apos;t have to answer all three.
              Write honestly, if you choose to write at all.
            </p>
            <ol className="space-y-4 rounded-2xl bg-[#FFFDF9] p-6 text-lg leading-8">
              <li><strong>1. The waiting.</strong> What have you been bringing before God that still feels unanswered?</li>
              <li><strong>2. The honest question.</strong> What have you been feeling that you&apos;ve found difficult to express to God or someone you trust?</li>
              <li><strong>3. The truth to remember.</strong> What does Psalm 13 reveal about how we can approach God when we&apos;re struggling?</li>
            </ol>
          </section>

          <section id="journey-reflection" className="scroll-mt-24 pt-4" aria-label="Private journey reflection">
            <JourneyReflection
              journeySlug="when-god-seems-silent"
              journeyTitle="When God Seems Silent"
              reflectionHeading="What are you carrying in this season of waiting?"
            />
          </section>

          <section aria-labelledby="pray" className="space-y-5 pt-4">
            <h2 id="pray" className={heading}>6. When you don&apos;t know what to pray</h2>
            <p className={paragraphs}>
              Perhaps you&apos;ve run out of words. You can use this prayer, change it,
              or simply return to Psalm 13.
            </p>
            <div className="rounded-2xl border border-[#C89B3C]/25 bg-[#FFFDF9] p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#2C3E50]">A prayer for the waiting</h3>
              <div className="mt-5 space-y-4 text-lg leading-8 text-[#23303D]/85">
                <p>Lord,</p>
                <p>You know what I&apos;ve been carrying.</p>
                <p>You know the prayers I&apos;ve repeated and the answers I&apos;ve been hoping for.</p>
                <p>Some days, I&apos;m tired. Some days, I&apos;m confused. And sometimes I wonder whether You&apos;re listening.</p>
                <p>I don&apos;t want to hide those questions from You. Help me bring them honestly before You.</p>
                <p>Teach me through Your Word. Remind me of Your faithful love when my circumstances feel uncertain.</p>
                <p>Give me wisdom for the decisions I need to make, courage to ask for help, and strength for the responsibilities before me.</p>
                <p>And when I cannot see what comes next, help me continue turning toward You.</p>
                <p>Thank You that I can bring even my hardest questions into prayer.</p>
                <p>In Jesus&apos; name, Amen.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="step" className="space-y-5 pt-4">
            <h2 id="step" className={heading}>7. Just one step for today</h2>
            <p className={paragraphs}>
              You don&apos;t have to figure everything out today. Find five quiet minutes.
              Read Psalm 13 again. Then pray without trying to find the perfect words.
            </p>
            <div className="rounded-2xl bg-[#FFFDF9] p-6 text-lg italic leading-8 text-[#2C3E50]">
              <p>Lord, I&apos;m tired of waiting.</p>
              <p className="mt-3">I&apos;m afraid to hope again.</p>
              <p className="mt-3">Lord, help me.</p>
            </div>
            <p className={paragraphs}>
              If there&apos;s a wise step available today, consider taking it:
              speak to someone you trust, ask for guidance, or seek appropriate support.
              If there isn&apos;t an obvious next step, you don&apos;t have to invent one.
              Prayer doesn&apos;t have to end with a solution to be sincere.
            </p>
          </section>

          <section aria-labelledby="worship" className="space-y-5 pt-4">
            <h2 id="worship" className={heading}>8. A moment of worship</h2>
            <p className={paragraphs}>
              Sometimes a song can help us reflect on truths we&apos;ve been reading.
              When a fitting Scripture &amp; Worship song is available, we&apos;ll offer it here.
              For now, you can return to Psalm 13 or choose a moment of silence.
              There&apos;s no pressure to feel anything in particular.
            </p>
          </section>

          <section aria-labelledby="leave" className="space-y-5 pt-4">
            <h2 id="leave" className={heading}>9. Before you go</h2>
            <p className={paragraphs}>
              Maybe tomorrow will look different. Maybe it won&apos;t.
              But you can return to this passage without pretending your story has reached a happy ending.
              You can read it again. You can pray again. You can bring the same question before God again.
            </p>
            <p className={paragraphs}>
              If you&apos;ve written something you&apos;d like to revisit, you may save it privately in My Compass.
              But you don&apos;t need to stay here. Take what you&apos;ve read into your day.
              Open your Bible. Speak with someone you trust. Make room for prayer.
            </p>
            <p className="border-l-2 border-[#C89B3C] pl-5 text-xl font-semibold leading-9 text-[#2C3E50]">
              You don&apos;t need to have all the answers to bring your questions before God.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href="/dashboard"
                className="inline-flex rounded-full border border-[#C89B3C]/50 px-5 py-3 text-sm font-semibold text-[#2C3E50] hover:bg-[#FFFDF9]"
              >
                Visit My Compass
              </Link>
              <a
                href={scriptureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#2C3E50] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Read Psalm 13 again
              </a>
            </div>
            <p className="pt-4 text-lg italic text-[#2C3E50]">Be still. Then know which way to go.</p>
          </section>
          <p className="border-t border-[#C89B3C]/20 pt-7 text-sm leading-6 text-[#23303D]/65">
            The Still Compass offers Scripture-based encouragement and reflection. It does not replace
            your local church, trusted spiritual relationships, or appropriate professional care.
          </p>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
