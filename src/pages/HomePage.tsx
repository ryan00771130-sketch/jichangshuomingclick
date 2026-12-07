import { useState } from "react";
import { ArrowUpRight, Copy, Check, Info } from "lucide-react";
import airportsData from "../data/airports.json";
import type { AirportItem } from "../types";

const airports = (airportsData as AirportItem[]).filter(
  (a) => a.publishStatus === "published"
);

export function HomePage() {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopy = (slug: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-8">
      <div className="space-y-12 min-w-0">
      <section className="space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-500/15 bg-zinc-500/10 px-3 py-1 text-xs text-neutral-600">
          <Info className="h-3.5 w-3.5" strokeWidth={1.25} />
          <span>2026 年 12 月更新 · 收录 {airports.length} 家机场 · 只写查得到的参数</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          机场推荐 2026：15 家高性价比机场说明与套餐对比
        </h1>

        <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
          <strong>先说结论：</strong>
          没有“最好的一家”，只有最适合你预算与用途的选择。月付 ¥19~¥25 入门可看
          <a href="/reviews/shenxingjiasu" className="mx-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            神行加速
          </a>
          、
          <a href="/reviews/shandianshu" className="mx-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            闪电鼠
          </a>
          与
          <a href="/reviews/huanquti" className="mx-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            环球梯
          </a>
          ；需要不限时备用包可看
          <a href="/reviews/guangsuyun" className="mx-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            光速云
          </a>
          与
          <a href="/reviews/yunjiexian" className="mx-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            云界线
          </a>
          。完整横向参数见
          <a href="/compare" className="ml-1 underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
            15 家机场比价总表
          </a>
          。
        </p>

        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-xs leading-relaxed text-neutral-600">
          资料核验日期：2026-12-07。本站不做主观测速与解锁保证，仅核验公开套餐资费、优惠码与客户端规则，实际价格以各服务商官网结算页为准。第一次购买任何一家，均建议先付一个月自测本地网络。
        </div>

        <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50/70">
          <table>
            <thead>
              <tr>
                <th>使用场景</th>
                <th>预算区间</th>
                <th>推荐查看</th>
                <th>选型要点</th>
              </tr>
            </thead>
            <tbody className="text-xs sm:text-sm text-neutral-700">
              <tr>
                <td className="font-medium text-neutral-900">极低频应急备用</td>
                <td>¥39 – ¥147 一次性</td>
                <td><a href="/reviews/huanquti" className="underline text-neutral-900">环球梯</a> / <a href="/reviews/yunjiexian" className="underline text-neutral-900">云界线</a> / <a href="/reviews/guangsuyun" className="underline text-neutral-900">光速云</a></td>
                <td>不限时用完即止，光速云 247GB 折合 ¥0.60/GB</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">日常 100GB 主力</td>
                <td>¥15.9 – ¥20 / 月</td>
                <td><a href="/reviews/shenxingjiasu" className="underline text-neutral-900">神行加速</a> / <a href="/reviews/dalaoyun" className="underline text-neutral-900">大佬云</a> / <a href="/reviews/muguangjiasu" className="underline text-neutral-900">暮光加速</a></td>
                <td>叠加 8 折券后月付约 ¥15.9，先月付实测一周</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">轻量年付保活</td>
                <td>¥89 – ¥109 / 年</td>
                <td><a href="/reviews/tiziyun" className="underline text-neutral-900">梯子云</a> / <a href="/reviews/shanyue" className="underline text-neutral-900">闪跃</a> / <a href="/reviews/lingdongyun" className="underline text-neutral-900">灵动云</a></td>
                <td>每月 60GB–80GB，年付特惠版不参与折扣</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">多端共用 / 大流量</td>
                <td>1x 倍率不限设备</td>
                <td><a href="/reviews/feiv" className="underline text-neutral-900">飞V</a> / <a href="/reviews/yinxingren" className="underline text-neutral-900">隐形人</a> / <a href="/reviews/liulianyun" className="underline text-neutral-900">榴莲云</a></td>
                <td>最高支持 1.6TB–1.8TB/月，注意核对并发规则</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="basics-heading" className="space-y-4">
        <h2 id="basics-heading" className="text-xl font-semibold text-neutral-900">
          先弄懂四个词：机场、订阅、节点、客户端
        </h2>
        <p className="text-sm text-neutral-600">
          第一次接触跨境网络工具，先把这四个基础概念对应清楚，后面的价格、倍率与客户端教程才能看懂。
        </p>
        <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50/70">
          <table>
            <thead>
              <tr>
                <th>术语</th>
                <th>是什么</th>
                <th>你需要做什么</th>
              </tr>
            </thead>
            <tbody className="text-sm text-neutral-700">
              <tr>
                <td className="font-medium text-neutral-900">机场</td>
                <td>将香港、日本、新加坡、美国等地服务器打包成流量套餐出售的服务商。</td>
                <td>按预算与流量需求挑一家购买套餐。</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">订阅</td>
                <td>购买后后台生成的一条专属链接，用于让客户端定期拉取最新节点列表。</td>
                <td>复制后导入客户端，切勿泄露给他人。</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">节点</td>
                <td>订阅内的单台服务器，通常标注地区与线路类型。</td>
                <td>日常选香港/日本/新加坡，AI 或美区服务选对应地区。</td>
              </tr>
              <tr>
                <td className="font-medium text-neutral-900">客户端</td>
                <td>安装在电脑或手机上的代理软件，负责加密转发与本地分流。</td>
                <td>
                  参考{" "}
                  <a href="/guides" className="underline decoration-zinc-600 underline-offset-4 hover:text-neutral-950">
                    中立客户端配置教程
                  </a>{" "}
                  完成导入。
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="checklist-heading" className="space-y-4">
        <h2 id="checklist-heading" className="text-xl font-semibold text-neutral-900">
          付款前核对五件事：月付、线路、倍率、设备数、客户端
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-neutral-700">
          <li><strong>优先月付：</strong>初次使用只买一个月，晚高峰 20:00–23:00 连续使用一周满意后再续费。</li>
          <li><strong>看清优惠码限制：</strong>部分 8 折券仅限月付（如大佬云、闪电鼠），年付特惠小包通常不参与折扣。</li>
          <li><strong>核对流量倍率：</strong>1x 倍率用 1GB 扣 1GB；高倍率专线节点消耗更快，购买前需确认。</li>
          <li><strong>确认设备限制：</strong>多设备同时在线需留意是否标注“不限设备”或并发 IP 上限。</li>
          <li><strong>通用客户端支持：</strong>支持 Clash / Shadowrocket 等通用订阅的工具，日后迁移更方便。</li>
        </ol>
      </section>

      <section aria-labelledby="list-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="list-heading" className="text-xl font-semibold text-neutral-900">
            15 家机场套餐与优惠码清单
          </h2>
          <a
            href="/compare"
            className="text-xs text-neutral-600 underline decoration-zinc-700 underline-offset-4 hover:text-neutral-900"
          >
            查看全量横向比价表 →
          </a>
        </div>

        <div className="space-y-6">
          {airports.map((item, idx) => (
            <article
              key={item.slug}
              id={`airport-${item.slug}`}
              className="scroll-mt-20 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 sm:p-6 transition-all duration-200 ease-out hover:border-neutral-300"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-zinc-500">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      <a
                        href={`/reviews/${item.slug}`}
                        className="hover:underline decoration-zinc-600 underline-offset-4"
                      >
                        {item.name}
                      </a>
                    </h3>
                    <span className="rounded-full border border-zinc-500/15 bg-zinc-500/10 px-2.5 py-0.5 text-xs text-neutral-600">
                      {item.dataStatus === "unverified" ? "待核验" : `核验于 ${item.verifiedDate}`}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">{item.summary}</p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {item.coupon !== "待核验" && item.coupon !== "暂无公开优惠码" && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.slug, item.coupon)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-xs text-neutral-800 transition-all duration-200 ease-out hover:bg-neutral-200"
                    >
                      {copiedSlug === item.slug ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.25} />
                          <span>已复制 {item.coupon}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-neutral-600" strokeWidth={1.25} />
                          <span>优惠码: {item.coupon}</span>
                        </>
                      )}
                    </button>
                  )}
                  <a
                    href={`/go/${item.slug}`}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition-all duration-200 ease-out hover:bg-white"
                  >
                    <span>去官网</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </a>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-neutral-200 pt-4 text-xs sm:grid-cols-4">
                <div>
                  <div className="text-zinc-500">最低月付</div>
                  <div className="mt-0.5 font-medium text-neutral-800">{item.minMonthly}</div>
                </div>
                <div>
                  <div className="text-zinc-500">年付入门</div>
                  <div className="mt-0.5 font-medium text-neutral-800">{item.annualEntry}</div>
                </div>
                <div>
                  <div className="text-zinc-500">不限时流量包</div>
                  <div className="mt-0.5 font-medium text-neutral-800">{item.onetimeMin}</div>
                </div>
                <div>
                  <div className="text-zinc-500">iOS 识别码</div>
                  <div className="mt-0.5 font-mono text-neutral-800">{item.iosCode}</div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                <span>{item.lineType}</span>
                <a
                  href={`/reviews/${item.slug}`}
                  className="text-neutral-700 hover:text-neutral-950 transition-all duration-200 ease-out"
                >
                  查看完整套餐表与规则审计 →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4 space-y-3">
          <div className="text-xs font-medium text-neutral-600">15 家机场快速导航</div>
          <nav aria-label="机场目录" className="space-y-1">
            {airports.map((item, idx) => (
              <a
                key={item.slug}
                href={`#airport-${item.slug}`}
                className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-neutral-600 transition-all duration-200 ease-out hover:bg-neutral-100 hover:text-neutral-900"
              >
                <span className="truncate">
                  {String(idx + 1).padStart(2, "0")}. {item.name}
                </span>
                <span className="shrink-0 rounded-full border border-zinc-500/15 bg-zinc-500/10 px-1.5 py-0.5 text-[10px] text-neutral-600">
                  {item.coupon !== "待核验" && item.coupon !== "暂无公开优惠码" ? "8折" : item.minMonthly.split(" ")[0]}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}

