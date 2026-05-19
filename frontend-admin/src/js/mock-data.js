// Mock Data - 使用真实可访问的图片URL
import { DEFAULT_AVATAR } from './utils.js';

export const SKILLS = [
    {
        id: 1,
        title: "Photoshop 精修教学",
        category: "design",
        author: "Alice",
        authorAvatar: DEFAULT_AVATAR,
        desc: "5年设计经验，教你人像精修与海报合成。从基础工具到高级技巧，一对一指导。",
        exchange: "想学英语口语 / 雅思备考",
        location: "北京",
        image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        title: "Python 爬虫入门",
        category: "tech",
        author: "Bob",
        authorAvatar: DEFAULT_AVATAR,
        desc: "带你从零写一个自动化脚本，解放双手。适合零基础，包教包会。",
        exchange: "求手工烘焙教程 / 咖啡拉花",
        location: "上海",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "尤克里里弹唱速成",
        category: "life",
        author: "Charlie",
        authorAvatar: DEFAULT_AVATAR,
        desc: "包教包会，一周学会《情非得已》。线上视频教学，时间灵活。",
        exchange: "前端开发基础 / HTML+CSS",
        location: "深圳",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "PPT 商业路演美化",
        category: "office",
        author: "Diana",
        authorAvatar: DEFAULT_AVATAR,
        desc: "麦肯锡风格 PPT 制作技巧。让你的演示文稿专业又美观。",
        exchange: "瑜伽入门 / 冥想引导",
        location: "杭州",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "视频剪辑与特效",
        category: "design",
        author: "Emma",
        authorAvatar: DEFAULT_AVATAR,
        desc: "Premiere + After Effects 实战教学，从剪辑到特效一站式掌握。",
        exchange: "摄影技巧 / 构图指导",
        location: "广州",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "Excel 数据分析",
        category: "office",
        author: "Frank",
        authorAvatar: DEFAULT_AVATAR,
        desc: "数据透视表、VLOOKUP、图表制作，让你的Excel技能提升一个档次。",
        exchange: "健身指导 / 运动计划",
        location: "成都",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
    }
];

// 达人故事图片配置 - 支持线上图片和本地SVG降级
const STORY_IMAGES = {
    // 瑜伽/健康场景 - 先尝试线上，失败后使用本地
    yoga: {
        online: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        local: 'images/stories/story-1-yoga.svg'
    },
    // 烘焙/食物场景 - 先尝试线上，失败后使用本地
    baking: {
        online: 'https://images.unsplash.com/photo-1556910103-509282cdf6ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        local: 'images/stories/story-2-baking.svg'
    },
    // 团队协作场景 - 先尝试线上，失败后使用本地
    teamwork: {
        online: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        local: 'images/stories/story-3-teamwork.svg'
    }
};

export const STORIES = [
    {
        id: 1,
        title: "程序员与瑜伽老师的跨界交换",
        author: "David & Sarah",
        // 先尝试线上图片，失败后使用本地SVG - 瑜伽/健康场景
        image: STORY_IMAGES.yoga.online,
        imageFallback: STORY_IMAGES.yoga.local,
        content: "David 是一名前端工程师，长期久坐导致腰椎问题。Sarah 是专业的瑜伽老师，想要一个个人工作室网站。两人通过 Skill Bank 相遇，David 帮 Sarah 搭建了精美的响应式网站，Sarah 则通过线上课程教 David 改善体态。3个月后，David 的腰痛明显缓解，Sarah 的网站也成功上线，两人还成了好朋友。",
        audio: null
    },
    {
        id: 2,
        title: "用法语换来了烘焙技能",
        author: "Jean & Li",
        // 先尝试线上图片，失败后使用本地SVG - 烘焙/食物场景
        image: STORY_IMAGES.baking.online,
        imageFallback: STORY_IMAGES.baking.local,
        content: "留学生 Jean 来自法国，想念家乡的面包味道。Li 是一名烘焙爱好者，计划去法国旅游。两人一拍即合：Jean 每周教 Li 两小时法语，Li 则教 Jean 制作法式面包和可颂。现在 Jean 已经能做出地道的法式面包，Li 也掌握了基本的法语对话，两人还计划一起去法国旅行。",
        audio: null
    },
    {
        id: 3,
        title: "设计师与程序员的完美搭档",
        author: "Mia & Tom",
        // 先尝试线上图片，失败后使用本地SVG - 团队协作场景
        image: STORY_IMAGES.teamwork.online,
        imageFallback: STORY_IMAGES.teamwork.local,
        content: "Mia 是 UI 设计师，想学习前端开发实现自己的设计。Tom 是后端工程师，需要提升 UI 设计能力。他们通过技能交换，Mia 学会了 React 基础，Tom 掌握了设计规范和 Figma 使用。现在两人已经合作完成了多个项目，成为了长期的工作伙伴。",
        audio: null
    }
];

export const CURRENT_USER = {
    id: 999,
    name: "Admin User",
    avatar: DEFAULT_AVATAR,
    role: "vip"
};
