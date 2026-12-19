import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Heart, Check } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  WHATSAPP_MESSAGES,
  buildMailtoHref,
  buildWhatsAppHref,
} from "@/lib/contact";

const volunteeringAreas = [
  "Supporting children's education",
  "Helping with learning activities",
  "Sharing knowledge and practical skills",
  "Supporting community initiatives",
  "Contributing time and expertise",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;
    const body = [message, "", name, email, phone].filter(Boolean).join("\r\n");
    window.location.href = buildMailtoHref("Website Enquiry – Satya Shikha", body);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-28 bg-gradient-to-br from-primary via-primary to-[hsl(155_45%_16%)] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_85%_25%,hsl(var(--accent))_0%,transparent_48%)]"
        />
        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-[1.14] mb-5">
              Contact Satya Shikha
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed">
              Whether you want to visit, volunteer, collaborate, or simply learn more 
              about our work, we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                Reach Out to Us
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We welcome visitors, volunteers, and anyone interested in supporting 
                quality education for children in rural Odisha. Feel free to reach out 
                through any of the following channels.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">
                      Dahya Village, Boudh District,<br />
                      Odisha, India – 762014
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone / WhatsApp</h4>
                    <a
                      href={`tel:${CONTACT_PHONE_E164}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Contact Person: Jhasketan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <a
                      href={buildMailtoHref(
                        "Website Enquiry – Satya Shikha",
                        "Hello Satya Shikha,\r\n\r\nI would like to connect with your organisation."
                      )}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Visiting Hours</h4>
                    <p className="text-muted-foreground">
                      Monday – Saturday: 9:00 AM – 5:00 PM<br />
                      <span className="text-sm">(Please call ahead to schedule a visit)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href={buildWhatsAppHref(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-xl hover:bg-[#20BA5C] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-6 h-6" />
                <div className="text-left">
                  <p className="font-semibold">Chat on WhatsApp</p>
                  <p className="text-sm opacity-90">Connect with our team directly</p>
                </div>
              </a>
            </div>

            {/* Contact Form */}
            <div className="card-ngo p-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number (Optional)
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how you'd like to connect or help..."
                    required
                    rows={5}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="w-full"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Open Email Draft
                </Button>
                <p className="text-sm text-muted-foreground">
                  Review and send in your email app. If it doesn't open, email info@satyashikha.org directly.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteering Section */}
      <section
        id="volunteering"
        className="section-padding bg-secondary/45 border-y border-border/70"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div>
              <span className="eyebrow-label">Volunteering</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
                Interested in Volunteering?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-7 max-w-xl">
                Have some time, skills or knowledge you'd like to share? Get in touch 
                with us to learn more about volunteering opportunities and how you 
                could contribute to the community.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Button variant="default" size="lg" asChild>
                  <a
                    href={buildWhatsAppHref(WHATSAPP_MESSAGES.volunteering)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Enquire About Volunteering
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a
                    href={buildMailtoHref(
                      "Volunteering Enquiry – Satya Shikha",
                      "Hello Satya Shikha,\r\n\r\nI am interested in volunteering with your organisation. I would like to know more about the available opportunities and how I can contribute."
                    )}
                    className="flex items-center justify-center gap-2"
                  >
                    <Mail className="w-5 h-5" />
                    Email About Volunteering
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:pt-2">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Possible Ways to Contribute
              </h3>
              <ul className="divide-y divide-border/80 border-y border-border/80">
                {volunteeringAreas.map((area) => (
                  <li key={area} className="py-3.5 flex items-center gap-3 text-foreground/90">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                No lengthy application form required — reach out via WhatsApp or email 
                and our team will share how you can get involved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-accent font-medium mb-2">Get Involved</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ways You Can Help
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              There are many ways to support the children of Dahya. Every contribution, 
              big or small, makes a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-border/80 border-y border-border/80 py-10">
            <div className="text-center px-4 md:px-8">
              <div className="w-12 h-12 rounded-full bg-background border border-border/70 mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Volunteer
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Share your skills and time. Teach, mentor, or help with activities.
              </p>
            </div>

            <div className="text-center px-4 md:px-8">
              <div className="w-12 h-12 rounded-full bg-background border border-border/70 mx-auto mb-4 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Spread the Word
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Tell others about Satya Shikha. Share our story with your network.
              </p>
            </div>

            <div className="text-center px-4 md:px-8">
              <div className="w-12 h-12 rounded-full bg-background border border-border/70 mx-auto mb-4 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Partner With Us
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Organizations and individuals interested in collaboration are welcome.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              <strong>Note:</strong> We are working on setting up a formal donation system. 
              For now, please contact us directly to discuss how you can support.
            </p>
            <Button variant="accent" size="lg" asChild>
              <a
                href={buildWhatsAppHref(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Write to Us to Support
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
