import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Heart } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const whatsappNumber = "918658675196";
  const whatsappMessage = encodeURIComponent(
    "Hello! I'm interested in learning more about Satya Shikha and how I can get involved."
  );

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-primary">
        <div className="container-ngo relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-accent/90 text-accent-foreground rounded-full text-sm font-medium mb-6">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Contact Satya Shikha
          </h1>
          <p className="text-lg text-primary-foreground/90 leading-relaxed max-w-2xl mx-auto">
            Whether you want to visit, volunteer, collaborate, or simply learn more 
            about our work, we'd love to hear from you.
          </p>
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
                      href="tel:+918658675196"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 8658675196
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
                      href="mailto:info@satyashikha.org"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      info@satyashikha.org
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
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-2xl hover:bg-[#20BA5C] transition-colors shadow-lg"
              >
                <MessageCircle className="w-6 h-6" />
                <div className="text-left">
                  <p className="font-semibold">Chat on WhatsApp</p>
                  <p className="text-sm opacity-90">Quick response guaranteed</p>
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
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="section-padding bg-muted">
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-ngo text-center">
              <div className="w-14 h-14 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Volunteer
              </h4>
              <p className="text-muted-foreground text-sm">
                Share your skills and time. Teach, mentor, or help with activities.
              </p>
            </div>

            <div className="card-ngo text-center">
              <div className="w-14 h-14 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Spread the Word
              </h4>
              <p className="text-muted-foreground text-sm">
                Tell others about Satya Shikha. Share our story with your network.
              </p>
            </div>

            <div className="card-ngo text-center sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                Partner With Us
              </h4>
              <p className="text-muted-foreground text-sm">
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
              <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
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
