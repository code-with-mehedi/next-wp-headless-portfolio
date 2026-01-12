import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Code2, 
  Smartphone, 
  Cloud, 
  Github, 
  Linkedin, 
  Mail,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-neutral-900 tracking-tight">
                Hello.
              </h1>
              <h2 className="text-5xl lg:text-7xl font-bold text-neutral-900 tracking-tight">
                I&apos;m <span className="text-orange-500">Mehedi</span>
              </h2>
              <p className="text-2xl lg:text-3xl text-neutral-600 font-medium">
                Full Stack Developer
              </p>
            </div>

            <p className="text-lg text-neutral-600 max-w-xl">
              13+ years of experience crafting scalable web applications, 
              WordPress solutions, and Shopify apps. Passionate about clean code 
              and delivering exceptional user experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8">
                <Link href="#contact">Got a project?</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 border-2 border-neutral-900">
                <Link href="#projects">View My Work</Link>
              </Button>
            </div>
          </div>

          {/* Right: Profile Image Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center border-4 border-orange-500 shadow-lg">
                <div className="text-center">
                  <div className="text-6xl lg:text-8xl font-bold text-orange-500">MH</div>
                  <div className="text-sm text-neutral-600 mt-2">Profile Photo</div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 pt-8 border-t border-neutral-200">
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            {["WordPress", "Shopify", "Node.js", "React", "Next.js", "TypeScript", "DevOps", "Docker"].map((tech) => (
              <Badge 
                key={tech} 
                variant="secondary" 
                className="px-4 py-2 text-sm bg-neutral-100 text-neutral-900 hover:bg-neutral-200 rounded-full border-0"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-neutral-900 mb-2">
            About me
            <span className="block w-16 h-1 bg-orange-500 mt-2"></span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mt-12">
            {/* Left: Services */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">Services</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Website Development</h4>
                    <p className="text-neutral-600 text-sm mt-1">
                      Custom WordPress themes, headless CMS solutions, and modern web applications
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Shopify App Development</h4>
                    <p className="text-neutral-600 text-sm mt-1">
                      Custom Shopify apps, storefront customization, and e-commerce solutions
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Cloud className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">DevOps & Infrastructure</h4>
                    <p className="text-neutral-600 text-sm mt-1">
                      CI/CD pipelines, cloud deployment, Docker, and scalable architecture
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Bio & Stats */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">Biography</h3>
                <p className="text-neutral-600 leading-relaxed">
                  With over 13 years of experience in full-stack development, I specialize in 
                  building robust WordPress solutions, developing custom Shopify applications, and 
                  architecting scalable Node.js and React applications. My passion lies in creating 
                  clean, maintainable code and delivering solutions that drive business growth.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-neutral-200">
                <div>
                  <div className="text-3xl font-bold text-neutral-900">200+</div>
                  <div className="text-sm text-neutral-600 mt-1">Completed Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-900">98%</div>
                  <div className="text-sm text-neutral-600 mt-1">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-900">13+</div>
                  <div className="text-sm text-neutral-600 mt-1">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-neutral-900 mb-2">
            Projects
            <span className="block w-16 h-1 bg-orange-500 mt-2"></span>
          </h2>

          {/* Shopify Apps */}
          <div className="mt-12 mb-8">
            <h3 className="text-2xl font-semibold text-neutral-900 mb-6">Shopify Apps</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Codmonster */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "Remix", "React", "TypeScript"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">Codmonster</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  A powerful Shopify app for developers and merchants, providing advanced customization tools and features.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/codmonster" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* FramoAI */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "AI", "React", "Node.js"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">FramoAI</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  AI-powered Shopify app leveraging machine learning to enhance store performance and customer experience.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/framo-ai" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Facebook Messenger Bridge */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "Facebook API", "Messenger", "Node.js"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">Facebook Messenger Bridge</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Seamlessly connect Shopify stores with Facebook Messenger for enhanced customer communication and support.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/facebook-messenger-bridge" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* SupportAI */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "AI", "Chatbot", "Support"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">SupportAI</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Intelligent AI-powered customer support solution for Shopify stores, automating responses and improving efficiency.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/supportai" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* RedX Delivery */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "Logistics", "API Integration", "Delivery"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">RedX Delivery</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Complete delivery management solution for Shopify stores, integrating with RedX logistics for seamless shipping.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/redx-delivery" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Upsell and Cross Sell */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Shopify", "E-commerce", "Upsell", "Cross-sell"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">Upsell and Cross Sell</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Advanced upsell and cross-sell functionality to increase average order value and boost sales for Shopify merchants.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://apps.shopify.com/recently-viewed-app" target="_blank">
                    View on Shopify App Store
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* WordPress/WooCommerce Plugins */}
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-neutral-900 mb-6">WordPress/WooCommerce Plugins</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* StoreGrowth Sales Booster */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["WordPress", "WooCommerce", "PHP", "Sales"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">StoreGrowth Sales Booster</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Powerful WooCommerce plugin designed to boost sales through advanced features and optimization tools for online stores.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://wordpress.org/plugins/storegrowth-sales-booster/" target="_blank">
                    View on WordPress.org
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* RedX for WooCommerce */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["WordPress", "WooCommerce", "Logistics", "Shipping"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">RedX for WooCommerce</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Seamless integration between WooCommerce stores and RedX delivery service for automated shipping management.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://wordpress.org/plugins/redx-for-woocommerce/" target="_blank">
                    View on WordPress.org
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* FraudGuard for WooCommerce */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {["WordPress", "WooCommerce", "Security", "Fraud Detection"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-2">FraudGuard for WooCommerce</h4>
                <p className="text-neutral-600 text-sm mb-4">
                  Advanced fraud detection and prevention system for WooCommerce stores, protecting merchants from fraudulent orders.
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="https://wordpress.org/plugins/fraudguard-for-woocommerce/" target="_blank">
                    View on WordPress.org
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-neutral-900 mb-2">
            Contacts
            <span className="block w-16 h-1 bg-orange-500 mt-2"></span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mt-12">
            {/* Left: Text */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-neutral-900">
                Have a project?<br />Let&apos;s talk!
              </h3>
              <p className="text-neutral-600">
                I&apos;m always open to discussing new projects, creative ideas, 
                or opportunities to be part of your vision.
              </p>
              <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8">
                <Link href="mailto:hello@example.com">
                  <Mail className="w-5 h-5 mr-2" />
                  Send Email
                </Link>
              </Button>
            </div>

            {/* Right: Contact Form */}
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-900 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border-b-2 border-neutral-300 focus:border-orange-500 focus:outline-none bg-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border-b-2 border-neutral-300 focus:border-orange-500 focus:outline-none bg-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-900 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border-b-2 border-neutral-300 focus:border-orange-500 focus:outline-none bg-transparent resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <Button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white rounded-full">
                Submit
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
