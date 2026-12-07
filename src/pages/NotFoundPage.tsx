export function NotFoundPage() {
  return (
    <div className="py-16 space-y-4">
      <h1 className="text-2xl font-semibold text-neutral-900">404 · 页面不存在</h1>
      <p className="text-sm text-neutral-600">
        您访问的路径不存在或已下线。请返回{" "}
        <a href="/" className="underline text-neutral-800 hover:text-neutral-950">
          首页榜单
        </a>{" "}
        或查看{" "}
        <a href="/compare" className="underline text-neutral-800 hover:text-neutral-950">
          比价总表
        </a>
        。
      </p>
    </div>
  );
}
