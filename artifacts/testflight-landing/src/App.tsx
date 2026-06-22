import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion } from "framer-motion";
import { 
  Rocket, 
  ShieldCheck, 
  Apple, 
  Zap, 
  CheckCircle2, 
  ChevronRight, 
  HelpCircle,
  Menu,
  X,
  Star
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const queryClient = new QueryClient();

const TELEGRAM_LINK = "https://t.me/freetoken2025";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="bg-primary p-1.5 rounded-lg">
            <Apple className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">TestFlight VN</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('features')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Tại sao chọn chúng tôi</button>
          <button onClick={() => scrollTo('pricing')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Bảng giá</button>
          <button onClick={() => scrollTo('process')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Quy trình</button>
          <button onClick={() => scrollTo('faq')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</button>
        </nav>

        <div className="hidden md:block">
          <Button asChild onClick={() => window.open(TELEGRAM_LINK, '_blank', 'noopener,noreferrer')}>
            <a>Liên hệ ngay</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          <button onClick={() => scrollTo('features')} className="text-left text-sm font-medium text-muted-foreground hover:text-foreground py-2">Tại sao chọn chúng tôi</button>
          <button onClick={() => scrollTo('pricing')} className="text-left text-sm font-medium text-muted-foreground hover:text-foreground py-2">Bảng giá</button>
          <button onClick={() => scrollTo('process')} className="text-left text-sm font-medium text-muted-foreground hover:text-foreground py-2">Quy trình</button>
          <button onClick={() => scrollTo('faq')} className="text-left text-sm font-medium text-muted-foreground hover:text-foreground py-2">FAQ</button>
          <Button className="w-full mt-2" asChild onClick={() => window.open(TELEGRAM_LINK, '_blank', 'noopener,noreferrer')}>
            <a>Liên hệ Telegram</a>
          </Button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>Dịch vụ upload app iOS số 1 Việt Nam</span>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Dịch Vụ <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Đẩy App Lên TestFlight</span> Chuyên Nghiệp
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl">
            Upload IPA iOS nhanh chóng, fix lỗi IPA, cấp chứng chỉ UDID. Dịch vụ TestFlight Vietnam uy tín giúp bạn phân phối app không cần qua App Store, bảo hành vĩnh viễn.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" className="h-14 px-8 text-base w-full sm:w-auto" asChild>
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
                <Rocket className="mr-2 w-5 h-5" />
                Liên hệ Telegram ngay
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base w-full sm:w-auto" asChild onClick={(e) => { e.preventDefault(); document.getElementById('pricing')?.scrollIntoView({behavior: 'smooth'}) }}>
              <a href="#pricing">Xem bảng giá</a>
            </Button>
          </motion.div>

          <motion.div variants={fadeIn} className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Hỗ trợ 24/7</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Bảo hành vĩnh viễn</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Bảo mật 100%</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <Rocket className="w-6 h-6 text-primary" />,
      title: "Tốc Độ Cực Nhanh",
      description: "Upload app iOS và nhận link TestFlight ngay sau đợt quét của Apple. Không cần chờ đợi duyệt app rườm rà."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Bảo Hành Vĩnh Viễn",
      description: "Dịch vụ cài app iOS không jailbreak an toàn nhất. Đảm bảo chứng chỉ P12 và provisioning profile luôn hoạt động ổn định."
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Fix Lỗi IPA Chuyên Sâu",
      description: "Xử lý triệt để mọi lỗi IPA khi đẩy app lên TestFlight. Đội ngũ Apple Developer giàu kinh nghiệm trực tiếp hỗ trợ."
    },
    {
      icon: <Star className="w-6 h-6 text-primary" />,
      title: "Uy Tín Hàng Đầu",
      description: "TestFlight VN tự hào là đối tác tin cậy của hàng trăm lập trình viên và doanh nghiệp tại Việt Nam."
    }
  ];

  return (
    <section id="features" className="py-20 bg-card/50 border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tại Sao Chọn TestFlight VN?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Giải pháp phân phối ứng dụng iOS hoàn hảo, thay thế quy trình kiểm duyệt khắt khe của App Store.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: idx * 0.1, duration: 0.5 } }
              }}
              className="bg-background p-6 rounded-2xl border border-border hover:border-primary/50 transition-colors"
            >
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Bảng Giá Dịch Vụ</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Chi phí hợp lý, minh bạch, đa dạng gói dịch vụ phù hợp với mọi nhu cầu đẩy app iOS của bạn.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Gói 3 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: 0.2 } } }}
            className="bg-card p-8 rounded-3xl border border-border"
          >
            <h3 className="text-xl font-semibold mb-2">Chứng Chỉ UDID 1 Năm</h3>
            <div className="text-3xl font-bold mb-6 text-foreground">100.000 VNĐ</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Hạn dùng: 365 ngày</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>1 chứng chỉ P12</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>1 Mobileprovision</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Bảo hành 365 ngày</span>
              </li>
            </ul>
            <Button className="w-full" variant="outline" asChild>
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">Mua ngay</a>
            </Button>
          </motion.div>

          {/* Gói 1 - VIP */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { delay: 0.1 } } }}
            className="bg-card p-8 rounded-3xl border-2 border-primary relative shadow-[0_0_40px_-10px_rgba(0,113,227,0.3)] md:-mt-8 md:mb-8"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
              Phổ biến nhất
            </div>
            <h3 className="text-2xl font-bold mb-2">TestFlight VIP 1 Tháng</h3>
            <div className="text-4xl font-extrabold mb-2 text-foreground">3.000.000 VNĐ</div>
            <p className="text-primary text-sm font-medium mb-6">Ưu đãi: Thuê 3 tháng giảm 20%</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">1 Link TestFlight riêng</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">Không giới hạn lượt tải</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">Miễn phí fix lỗi IPA</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Bảo hành vĩnh viễn</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Hạn dùng: 30 ngày</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Link ngay sau đợt quét của Apple</span>
              </li>
            </ul>
            <Button className="w-full h-12 text-base" size="lg" asChild>
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">Đặt mua VIP</a>
            </Button>
          </motion.div>

          {/* Gói 2 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: 0.3 } } }}
            className="bg-card p-8 rounded-3xl border border-border"
          >
            <h3 className="text-xl font-semibold mb-2">Fix IPA Upload TestFlight</h3>
            <div className="text-3xl font-bold mb-6 text-foreground">1.500.000 VNĐ</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Fix toàn bộ lỗi IPA</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Đảm bảo upload TestFlight thành công</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Hỗ trợ tận tay bởi chuyên gia</span>
              </li>
            </ul>
            <Button className="w-full mt-auto" variant="outline" asChild>
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">Liên hệ ngay</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: "01", title: "Liên hệ Telegram", desc: "Nhắn tin cho TestFlight VN qua Telegram để mô tả nhu cầu và gửi file IPA của bạn." },
    { num: "02", title: "Kiểm tra & Báo giá", desc: "Kỹ thuật viên sẽ kiểm tra file IPA, tư vấn gói dịch vụ phù hợp và xác nhận chi phí." },
    { num: "03", title: "Tiến hành Upload", desc: "Chúng tôi thực hiện đẩy app lên TestFlight, fix lỗi IPA nếu có để đảm bảo app được duyệt." },
    { num: "04", title: "Nhận Link & Cài đặt", desc: "Khách hàng nhận link TestFlight riêng và bắt đầu tải app iOS beta testing dễ dàng." }
  ];

  return (
    <section id="process" className="py-24 bg-card/30 border-y border-border px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Quy Trình Đơn Giản, Nhanh Chóng</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Chỉ với 4 bước, ứng dụng của bạn sẽ sẵn sàng trên các thiết bị iOS mà không cần qua App Store.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-border z-0"></div>

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: idx * 0.15, duration: 0.5 } }
              }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center text-xl font-bold text-primary mb-6 shadow-[0_0_15px_rgba(0,113,227,0.2)]">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "TestFlight là gì?",
      a: "TestFlight là ứng dụng chính thức của Apple giúp lập trình viên phân phối các phiên bản thử nghiệm (beta testing) của ứng dụng iOS đến người dùng trước khi phát hành chính thức trên App Store. Việc cài app iOS qua TestFlight rất an toàn và không cần jailbreak."
    },
    {
      q: "Làm thế nào để đẩy app lên TestFlight?",
      a: "Để đẩy app lên TestFlight, bạn cần có tài khoản Apple Developer, tạo provisioning profile, chứng chỉ P12 (Certificate iOS) và sử dụng Xcode hoặc Transporter để upload file IPA. Hoặc đơn giản hơn, bạn có thể sử dụng dịch vụ TestFlight VN để chúng tôi làm trọn gói cho bạn."
    },
    {
      q: "UDID là gì? Chứng chỉ UDID dùng để làm gì?",
      a: "UDID (Unique Device Identifier) là mã định danh duy nhất của mỗi thiết bị iOS. Đăng ký UDID vào tài khoản Apple Developer giúp tạo chứng chỉ (Certificate P12) và Mobileprovision để cài đặt app trực tiếp lên thiết bị đó mà không cần TestFlight hay App Store."
    },
    {
      q: "Fix lỗi IPA là gì? Tại sao IPA bị lỗi khi upload?",
      a: "Quá trình upload IPA lên App Store Connect thường gặp các lỗi về bundle ID, thiếu icon, sai phiên bản SDK, hoặc sai cấu hình certificate. Dịch vụ Fix lỗi IPA của chúng tôi sẽ biên dịch lại và sửa toàn bộ các cấu hình này để đảm bảo đẩy app lên TestFlight thành công."
    },
    {
      q: "Thời gian hoàn thành bao lâu?",
      a: "Quá trình xử lý và upload thường diễn ra trong vòng 1-3 giờ. Link TestFlight sẽ khả dụng ngay sau khi hệ thống của Apple hoàn tất đợt quét mã nguồn (thường từ 15-30 phút sau khi upload)."
    },
    {
      q: "App có bị Apple xóa khỏi TestFlight không?",
      a: "Với gói TestFlight VIP của chúng tôi, app được đảm bảo duy trì trên hệ thống. Nếu có bất kỳ vấn đề gì từ phía Apple, chúng tôi có chính sách bảo hành vĩnh viễn và sẽ hỗ trợ re-upload cho bạn."
    }
  ];

  return (
    <section id="faq" className="py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Câu Hỏi Thường Gặp</h2>
          <p className="text-muted-foreground">Giải đáp thắc mắc về dịch vụ upload app iOS và TestFlight Beta.</p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border-border">
              <AccordionTrigger className="text-left text-base md:text-lg font-medium hover:text-primary transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="container mx-auto max-w-4xl relative z-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="bg-card border border-primary/20 p-10 md:p-16 rounded-[2.5rem] shadow-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Sẵn Sàng Đưa App Của Bạn Tiếp Cận Người Dùng?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Liên hệ với TestFlight VN ngay hôm nay để nhận tư vấn miễn phí về dịch vụ đẩy app iOS, upload IPA TestFlight, và chứng chỉ UDID.
          </p>
          <Button size="lg" className="h-14 px-10 text-lg rounded-full" asChild>
            <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
              <Rocket className="mr-2 w-5 h-5" />
              Nhắn tin qua Telegram
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Apple className="w-6 h-6 text-primary" />
          <span className="font-bold text-xl tracking-tight">TestFlight VN</span>
        </div>
        <p className="text-muted-foreground text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} TestFlight VN. Dịch vụ đẩy app lên TestFlight chuyên nghiệp.
        </p>
        <div className="flex items-center gap-4">
          <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
            Liên hệ Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Process />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;