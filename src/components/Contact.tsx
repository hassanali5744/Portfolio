import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setFormData({ name: '', email: '', message: '' });
        alert('Message sent successfully — I will get back to you soon.');
      } else {
        console.error('Send failed', json);
        alert('Failed to send message. Please try again later or email hassann5744@gmail.com directly.');
      }
    } catch (err) {
      console.error('Error sending message', err);
      alert('An error occurred sending the message. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-black via-gray-950 to-black relative">
      {/* Golden accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-yellow-600 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              Get In <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">Touch</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-xl border border-yellow-600/20 group-hover:border-yellow-600/40 transition-colors">
                  <Mail className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Email</h3>
                  <p className="text-gray-400">hassann5744@gmail.com</p>
                  <p className="text-gray-500 text-sm mt-1">Available 24/7</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-xl border border-yellow-600/20 group-hover:border-yellow-600/40 transition-colors">
                  <Phone className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Phone</h3>
                  <p className="text-gray-400">+92-325-9621118</p>
                  <p className="text-gray-500 text-sm mt-1">Mon-Fri, 9AM-6PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-gradient-to-br from-yellow-600/20 to-yellow-600/5 rounded-xl border border-yellow-600/20 group-hover:border-yellow-600/40 transition-colors">
                  <MapPin className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">Location</h3>
                  <p className="text-gray-400">Lahore,Pakistan</p>
                  <p className="text-gray-500 text-sm mt-1">Open to remote work</p>
                </div>
              </div>
              
              <div className="pt-6">
                <h3 className="text-xl mb-4">Connect with me</h3>
                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="https://github.com/hassanali5744"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 hover:border-yellow-600/50 rounded-lg transition-colors"
                  >
                    <Github className="w-5 h-5 text-yellow-600" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="https://www.linkedin.com/in/hassan-ali-408310364/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 hover:border-yellow-600/50 rounded-lg transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-yellow-600" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="#"
                    className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black border border-yellow-600/20 hover:border-yellow-600/50 rounded-lg transition-colors"
                  >
                    <Twitter className="w-5 h-5 text-yellow-600" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
            
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-gray-900 border-yellow-600/20 focus:border-yellow-600 text-white placeholder:text-gray-500"
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-gray-900 border-yellow-600/20 focus:border-yellow-600 text-white placeholder:text-gray-500"
                  required
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-gray-900 border-yellow-600/20 focus:border-yellow-600 text-white placeholder:text-gray-500 min-h-[180px]"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black"
                size="lg"
              >
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}