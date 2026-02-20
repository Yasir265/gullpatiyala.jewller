// import { useState } from 'react';
// import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
// import { toast } from 'sonner';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: '',
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     toast.success('Message sent!', {
//       description: 'We will get back to you within 24 hours.',
//     });
//     setFormData({ name: '', email: '', phone: '', message: '' });
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   return (
//     <main className="pt-20">
//       {/* Hero */}
//       <section className="relative py-16 md:py-24 bg-luxury-dark">
//         <div className="container mx-auto px-4 text-center">
//           <p className="text-gold text-sm uppercase tracking-widest mb-4">Get in Touch</p>
//           <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-4">
//             Contact Us
//           </h1>
//           <p className="text-cream/70 text-lg max-w-2xl mx-auto">
//             Have questions? We're here to help. Reach out to us via WhatsApp for the fastest response.
//           </p>
//         </div>
//       </section>

//       {/* Contact Content */}
//       <section className="py-16 md:py-24 bg-background">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//             {/* Contact Info */}
//             <div>
//               <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">
//                 Let's Start a Conversation
//               </h2>
              
//               <div className="space-y-6 mb-12">
//                 <a
//                   href="https://wa.me/+923345371671"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-start gap-4 p-4 bg-[#25D366]/10 rounded-xl hover:bg-[#25D366]/20 transition-colors group"
//                 >
//                   <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
//                     <MessageCircle size={24} className="text-white" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-foreground group-hover:text-[#25D366] transition-colors">
//                       WhatsApp (Recommended)
//                     </p>
//                     <p className="text-muted-foreground text-sm">+92 334 5371671</p>
//                     <p className="text-gold text-sm mt-1">Fastest response • Usually within minutes</p>
//                   </div>
//                 </a>

//                 <div className="flex items-start gap-4 p-4">
//                   <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
//                     <Phone size={24} className="text-gold" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-foreground">Phone</p>
//                     <p className="text-muted-foreground text-sm">+92 334 5371671</p>
//                     {/* <p className="text-muted-foreground text-sm">+92 316 6099999</p> */}
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4 p-4">
//                   <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
//                     <Mail size={24} className="text-gold" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-foreground">Email</p>
//                     <p className="text-muted-foreground text-sm">info@gullpatiyalajewellers.pk</p>
//                     <p className="text-muted-foreground text-sm">sales@gullpatiyalajewellers.pk</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4 p-4">
//                   <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
//                     <MapPin size={24} className="text-gold" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-foreground">Showroom Address</p>
//                     <p className="text-muted-foreground text-sm">
//                       Main market,<br />
//                       Zia Masjid, Islamabad,<br />
//                       Pakistan 54000
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4 p-4">
//                   <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
//                     <Clock size={24} className="text-gold" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-foreground">Business Hours</p>
//                     <p className="text-muted-foreground text-sm">Monday - Sunday: 09:00 AM - 9:00 PM</p>
//                     <p className="text-muted-foreground text-sm">Friday: Closed</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Form */}
//             <div className="bg-card rounded-2xl border border-border p-8">
//               <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
//                 Send us a Message
//               </h3>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <label className="block text-sm font-medium text-foreground mb-2">
//                     Your Name
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
//                     placeholder="Enter your name"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-foreground mb-2">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
//                     placeholder="your@email.com"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-foreground mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
//                     placeholder="+92 3XX XXXXXXX"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-foreground mb-2">
//                     Your Message
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows={5}
//                     className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
//                     placeholder="Tell us about your requirements..."
//                   />
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   <Send size={18} />
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Map Placeholder */}
//       <section className="h-96 bg-muted relative">
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-center">
//             <MapPin size={48} className="text-gold mx-auto mb-4" />
//             <p className="text-foreground font-heading font-semibold text-lg">Gull Patiyala Jewellers</p>
//             <p className="text-muted-foreground text-sm">Zia Masjid, Islamabad</p>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_5bn3nbd';
const TEMPLATE_OWNER_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_OWNER || 'template_7bit3xl'; // Owner wala (auto-reply iske saath link kar dena dashboard mein)
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'gGCSDcoebjitXgkOC';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const templateParams = {
      name: formData.name,
      from_name: formData.name,
      to_name: formData.name,
      email: formData.email,              
      from_email: formData.email,
      from_phone: formData.phone || 'Not provided',
      message: formData.message,
      reply_to: formData.email,
      title: 'New Contact Form Submission',
      message_preview: formData.message.substring(0, 120) + (formData.message.length > 120 ? '...' : ''),
    };

    try {
      // Sirf owner template call karo → auto-reply dashboard se auto jayega
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_OWNER_ID,
        templateParams,
        PUBLIC_KEY
      );

      toast.success('Message sent successfully!', {
        description: 'We received your inquiry and sent a confirmation email to your inbox. We will reply within 24 hours.',
      });

      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error: any) {
      console.error('EmailJS Error:', error);
      let errorMsg = 'Something went wrong. Please try again.';
      if (error?.text) {
        errorMsg = error.text; // Yeh dikha dega agar koi issue ho (e.g. invalid recipient)
      }
      toast.error('Failed to send message', {
        description: `${errorMsg} – Try WhatsApp for instant help.`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="pt-20">
      <section className="relative py-16 md:py-24 bg-luxury-dark">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-sm uppercase tracking-widest mb-4">Get in Touch</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-4">
            Contact Us
          </h1>
          <p className="text-cream/70 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">
                Let's Start a Conversation
              </h2>
              
              <div className="space-y-6 mb-12">
                <a
                  href="https://wa.me/+923345371671"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 bg-[#25D366]/10 rounded-xl hover:bg-[#25D366]/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-[#25D366] transition-colors">
                      WhatsApp (Recommended)
                    </p>
                    <p className="text-muted-foreground text-sm">+92 334 5371671</p>
                    <p className="text-gold text-sm mt-1">Fastest response • Usually within minutes</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground text-sm">+92 334 5371671</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground text-sm">info@gullpatiyalajewellers.pk</p>
                    <p className="text-muted-foreground text-sm">sales@gullpatiyalajewellers.pk</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Showroom Address</p>
                    <p className="text-muted-foreground text-sm">
                      Main market,<br />
                      Zia Masjid, Islamabad,<br />
                      Pakistan 54000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Business Hours</p>
                    <p className="text-muted-foreground text-sm">Monday - Sunday: 09:00 AM - 9:00 PM</p>
                    <p className="text-muted-foreground text-sm">Friday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl border border-border p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
                Send us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="+92 3XX XXXXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <Send size={18} />
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="h-96 bg-muted relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-gold mx-auto mb-4" />
            <p className="text-foreground font-heading font-semibold text-lg">Gull Patiyala Jewellers</p>
            <p className="text-muted-foreground text-sm">Zia Masjid, Islamabad</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;