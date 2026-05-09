import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, Linkedin, ExternalLink, Sun, Moon } from "lucide-react";
import avatar from "../assets/avatar.jpg";
import { motion } from "framer-motion";
import { useState, useEffect } from 'react';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="rounded-full w-9 h-9"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}

function App() {
  const projects = [
    {
      title: "我的知识输出",
      description: "基于React和Node.js，我会在这里发布我的学习灵感",
      tags: ["React", "Node.js", "MongoDB", "Tailwind"],
      link: "#",
    },
    {
      title: "我喜欢的书籍",
      description: "它给我带来了力量，完善了自我",
      tags: [],
      link: "#",
    },
    {
      title: "深度自我反省",
      description: "对优秀者的剖析，对自我的探索",
      tags: ["个人成长", "反思"],
      link: "#",
    },
  ];

  const skills = [
    "HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js",
    "Tailwind CSS", "Node.js", "MongoDB", "PostgreSQL", "Git"
  ];

  const deepenMyself = [
    {
      title: "了解更多的我",
      link: "#"
    }
  ];

  const handleEmailClick = () => {
    const user = "676055709";
    const domain = "qq.com";
    window.location.href = `mailto:${user}@${domain}`;
  };

  return (
    <div className="min-h-screen transition-colors duration-300 text-slate-900 dark:text-slate-100">
      {/* 动态渐变背景 */}
      <motion.div
        className="fixed inset-0 -z-10"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(56, 189, 248, 0.4), transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.4), transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.2), transparent 60%),
            var(--bg-base)
          `,
          backgroundSize: '200% 200%',
        }}
      />
      <style dangerouslySetInnerHTML={{ __html: `
        :root { --bg-base: #f8fafc; }
        .dark { --bg-base: #020617; }
      `}} />

      {/* 1. 顶部导航栏 */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/0 hover:bg-white/80 dark:bg-slate-900/0 dark:hover:bg-slate-900/80 border-b border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex gap-5 items-center">
            <motion.h2
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 260, 
                damping: 20 
              }}
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              fzh
            </motion.h2>
          </div>
          <div className="flex gap-5 items-center">
            <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">关于我</a>
            <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">项目</a>
            <a href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">技能</a>
            <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">联系我</a>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* 2. 英雄区 */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-4 py-20 text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
          希望大家的生活更加便利
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
          展示我的博客文章，给外界一个了解我的平台，用文字来传递温暖
        </p>
      </motion.section>

      {/* 3. 关于我板块 */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="aspect-square rounded-2xl bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <img               
              src={avatar}
              alt="范子豪的头像"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              你好，我是范子豪 👋
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              我是一名前端开发工程师,目前在学习全栈,也就是ts和react的组合，我讨厌运动,因为运动会让人寿命缩短，我喜欢打游戏，喜欢一个人
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              除了写代码，我还喜欢阅读、摄影和旅行。我相信技术可以改变世界，
              也希望通过我的作品和分享帮助更多人学习编程,我学习计算机是因为计算机没有边界，我可以用它来解决任何问题
            </p>
            <div className="flex gap-4 mb-6">
              <Button variant="ghost" size="icon">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Mail className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex gap-6">
              <Button variant="ghost" className="w-full" asChild>
                <a href={deepenMyself[0].link} target="_blank" rel="noopener noreferrer">
                  更加了解我<ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 项目展示板块 */}
      <motion.section 
        id="projects" 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto px-4 py-16 bg-white/50 dark:bg-slate-800/50 rounded-3xl my-8"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full" asChild>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      查看详情 <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. 技能板块 */}
      <section id="skills" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">我的技能</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, index) => (
            <Badge key={index} className="text-lg px-4 py-2" variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* 6. 联系方式板块 */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16 bg-white/50 dark:bg-slate-800/50 rounded-3xl my-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">联系我</h2>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-600 dark:text-slate-300 mb-8">
            如果你有任何问题或者合作意向，欢迎随时联系我！
          </p>
          <div className="flex flex-col gap-4">
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full" 
              onClick={handleEmailClick}
            >
              <Mail className="mr-2 w-5 h-5" /> 发送邮件
            </Button>
            <Button variant="secondary" size="lg" className="w-full" asChild>
              <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 w-5 h-5" /> 访问我的GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. 页脚 */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400">
            © 2026 范子豪. All rights reserved.
          </p>
          <p className="text-slate-500 mt-2 text-sm">
            用 React 和 Tailwind CSS 构建 ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
