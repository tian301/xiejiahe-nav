export default {
  // 网站基础设置
  title: "Fastdo AI工具箱",
  desc: "一站式免费AI工具合集、PDF处理、图片编辑、格式转换、程序员工具箱",
  logo: "🔧",
  searchPlaceholder: "搜索AI工具、办公工具、实用工具箱...",

  // 导航分类 + 工具列表
  lists: [
    {
      name: "AI文案创作",
      children: [
        { name: "ChatGPT智能对话", link: "https://chat.openai.com" },
        { name: "Claude长文问答", link: "https://claude.ai" },
        { name: "文章改写润色", link: "https://quillbot.com" },
        { name: "文案自动生成", link: "https://www.copy.ai" },
        { name: "小红书文案创作", link: "https://writesonic.com" }
      ]
    },
    {
      name: "AI绘图设计",
      children: [
        { name: "DALL·E文生图", link: "https://labs.openai.com" },
        { name: "AI抠图去背景", link: "https://www.remove.bg" },
        { name: "AI照片修复高清", link: "https://hotpot.ai" },
        { name: "AI图片扩图", link: "https://uncrop.photo" },
        { name: "AI头像生成", link: "https://pfpmaker.com" }
      ]
    },
    {
      name: "PDF全能处理",
      children: [
        { name: "PDF合并拆分", link: "https://ilovepdf.com" },
        { name: "PDF压缩瘦身", link: "https://smallpdf.com" },
        { name: "PDF解锁去密码", link: "https://pdfunlock.com" },
        { name: "PDF转Word", link: "https://smallpdf.com" },
        { name: "图片转PDF", link: "https://jpg2pdf.com" }
      ]
    },
    {
      name: "图片工具箱",
      children: [
        { name: "图片无损压缩", link: "https://tinypng.com" },
        { name: "图片格式转换", link: "https://convertimage.io" },
        { name: "证件照换底色", link: "https://remove.bg/id-photo" },
        { name: "图片尺寸裁剪", link: "https://resizeimage.net" },
        { name: "AI图片去水印", link: "https://watermarkremover.io" }
      ]
    },
    {
      name: "音视频工具",
      children: [
        { name: "在线视频剪辑", link: "https://kapwing.com" },
        { name: "视频转GIF", link: "https://ezgif.com" },
        { name: "视频音频分离", link: "https://extractaudio.com" },
        { name: "AI自动生成字幕", link: "https://descript.com" }
      ]
    },
    {
      name: "程序员工具",
      children: [
        { name: "JSON在线格式化", link: "https://json.cn" },
        { name: "时间戳转换", link: "https://tool.chinaz.com/timestamp" },
        { name: "Base64编解码", link: "https://base64encode.org" },
        { name: "二维码在线生成", link: "https://cli.im" },
        { name: "网页颜色取色器", link: "https://htmlcolorcodes.com" }
      ]
    },
    {
      name: "办公效率工具",
      children: [
        { name: "短链接生成", link: "https://dwz.cn" },
        { name: "随机密码生成", link: "https://passwordsgenerator.net" },
        { name: "在线字数统计", link: "https://zishu.cn" },
        { name: "大小写格式转换", link: "https://tool.chinaz.com/upperlower" },
        { name: "常用单位换算", link: "https://unitconverter.io" }
      ]
    },
    {
      name: "生活实用工具",
      children: [
        { name: "IP地址查询", link: "https://ip138.com" },
        { name: "实时汇率换算", link: "https://xe.com" },
        { name: "万年历黄历", link: "https://rili.99166.com" },
        { name: "全网网盘搜索", link: "https://pansearch.top" }
      ]
    }
  ]
}