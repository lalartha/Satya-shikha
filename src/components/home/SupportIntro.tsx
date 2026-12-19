import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function SupportIntro() {
  return (
    <section className="py-14 md:py-20 bg-background border-t border-border/80">
      <div className="container-ngo">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-border/80">
          {/* Computer Donation Intro */}
          <div className="md:pr-10 lg:pr-14">
            <span className="eyebrow-label">Digital Learning</span>
            <h2 className="font-display text-2xl md:text-[1.75rem] font-bold text-foreground leading-snug mb-3">
              Give a Computer. Open a World of Possibilities.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 max-w-lg">
              Have an unused working desktop, laptop, monitor, keyboard, or mouse? 
              Your working digital equipment can help children at Satya Shikha gain 
              access to computers and explore new learning opportunities.
            </p>
            <Link
              to="/school#donate-computers"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Learn About Equipment Donation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Volunteering Intro */}
          <div className="pt-8 border-t border-border/80 md:pt-0 md:border-t-0 md:pl-10 lg:pl-14">
            <span className="eyebrow-label">Volunteering</span>
            <h2 className="font-display text-2xl md:text-[1.75rem] font-bold text-foreground leading-snug mb-3">
              Interested in Volunteering?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 max-w-lg">
              Have some time, skills or knowledge you'd like to share? Get in touch 
              with us to learn more about volunteering opportunities and how you could 
              contribute to the community.
            </p>
            <Link
              to="/contact#volunteering"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Enquire About Volunteering <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
