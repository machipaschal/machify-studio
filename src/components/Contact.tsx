
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to bring your vision to life? Get in touch and let's discuss your next project.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Send us a message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input 
                    placeholder="First name" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  />
                  <Input 
                    placeholder="Last name" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  />
                </div>
                <Input 
                  placeholder="Email address" 
                  type="email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Input 
                  placeholder="Subject" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Textarea 
                  placeholder="Your message"
                  rows={6}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Button className="w-full bg-[#8AD30B] hover:bg-[#8AD30B]/90 text-[#082233]">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white">Get in Touch</h3>
              <p className="text-gray-400 leading-relaxed">
                We're always excited to hear about new projects and opportunities. 
                Whether you're a startup looking to make your mark or an established 
                business ready to innovate, we're here to help bring your ideas to life.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#8AD30B]/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#8AD30B]" />
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-gray-400">hello@machifystudio.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#8AD30B]/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#8AD30B]" />
                </div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p className="text-gray-400">+(234 )8164146491</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#8AD30B]/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#8AD30B]" />
                </div>
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-gray-400">No. 5 K.c Ofoigbo Str., Obosi, Anambra State, Nigeria. </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-16 pt-8 border-t border-white/10">
        <p className="text-gray-400">
          © 2024 Machify Studio. All rights reserved.
        </p>
      </div>
    </section>
  );
};
