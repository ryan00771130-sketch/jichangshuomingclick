import { ArrowUpRight } from "lucide-react";

interface ToolLink {
  name: string;
  tag: string;
  desc: string;
  url: string;
}

const toolGroups: { title: string; items: ToolLink[] }[] = [
  {
    title: "客户端官方仓库（桌面端 / 移动端）",
    items: [
      {
        name: "Clash Verge Rev",
        tag: "Win / macOS / Linux",
        desc: "基于 Tauri 的主流 Mihomo 内核桌面端，支持规则分流与 TUN 模式。",
        url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
      },
      {
        name: "Mihomo Party",
        tag: "Win / macOS",
        desc: "界面简洁的开源 Mihomo 客户端，开箱即用。",
        url: "https://github.com/mihomo-party-org/mihomo-party/releases"
      },
      {
        name: "Shadowrocket",
        tag: "iOS / iPadOS",
        desc: "iOS 端通用代理工具，需使用非国区 Apple ID 在 App Store 下载。",
        url: "https://apps.apple.com/us/app/shadowrocket/id932747118"
      },
      {
        name: "Clash Meta for Android",
        tag: "Android",
        desc: "安卓端开源 Mihomo 内核客户端，支持主流订阅格式。",
        url: "https://github.com/MetaCubeX/ClashMetaForAndroid/releases"
      },
      {
        name: "Sing-box",
        tag: "全平台通用内核",
        desc: "新一代高性能通用代理平台，支持多协议与精细化路由。",
        url: "https://github.com/SagerNet/sing-box/releases"
      }
    ]
  },
  {
    title: "网络测速与路由诊断",
    items: [
      {
        name: "Speedtest by Ookla",
        tag: "带宽测速",
        desc: "全球节点最全的宽带上下行与延迟测试平台。",
        url: "https://www.speedtest.net/"
      },
      {
        name: "Fast.com",
        tag: "流媒体测速",
        desc: "Netflix 官方测速工具，直观反映海外流媒体真实吞吐。",
        url: "https://fast.com/"
      },
      {
        name: "Cloudflare Radar",
        tag: "全球路由观测",
        desc: "查看全球网络流量、BGP 路由与 DNS 解析健康度。",
        url: "https://radar.cloudflare.com/"
      }
    ]
  },
  {
    title: "DNS 泄漏与 IP 纯净度检测",
    items: [
      {
        name: "DNSLeakTest",
        tag: "DNS 泄漏检测",
        desc: "检测当前代理环境下的真实 DNS 出口归属，排查本地 DNS 泄漏。",
        url: "https://www.dnsleaktest.com/"
      },
      {
        name: "BrowserLeaks",
        tag: "IP / WebRTC 检测",
        desc: "全面检测出口 IP、WebRTC 暴露风险与浏览器指纹。",
        url: "https://browserleaks.com/ip"
      }
    ]
  },
  {
    title: "官方分流规则库",
    items: [
      {
        name: "Loyalsoldier/v2ray-rules-dat",
        tag: "路由规则集",
        desc: "社区维护的高频更新 GeoIP 与 GeoSite 分流规则数据库。",
        url: "https://github.com/Loyalsoldier/v2ray-rules-dat"
      },
      {
        name: "ACL4SSR",
        tag: "Clash 规则模板",
        desc: "经典在线分流规则转换与常用机场订阅模板仓库。",
        url: "https://github.com/ACL4SSR/ACL4SSR"
      }
    ]
  }
];

export function ToolsPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          使用工具导航：客户端官方仓库、测速与 DNS 检测入口
        </h1>
        <p className="text-sm text-neutral-600">
          本页仅聚合经核验的官方开源仓库与权威检测平台外链。如需客户端图文配置步骤与排障指引，请前往{" "}
          <a href="/guides" className="underline decoration-zinc-600 underline-offset-4 hover:text-neutral-900">
            中立客户端配置教程
          </a>
          。
        </p>
      </section>

      <div className="space-y-8">
        {toolGroups.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="text-lg font-semibold text-neutral-900">{group.title}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition-all duration-200 ease-out hover:border-neutral-300 hover:bg-neutral-100"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-neutral-900 group-hover:text-neutral-950">
                        {item.name}
                      </span>
                      <span className="rounded-full border border-zinc-500/15 bg-zinc-500/10 px-2 py-0.5 text-xs text-neutral-600">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-600">{item.desc}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs text-zinc-500 group-hover:text-neutral-700">
                    <span>访问官方页面</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
