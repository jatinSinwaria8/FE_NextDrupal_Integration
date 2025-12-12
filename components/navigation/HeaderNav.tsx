import { Link } from "@/components/navigation/Link"
import ArticleNav from "@/components/navigation/ArticleNav"

export function HeaderNav() {
  return (
    <header className="bg-white shadow-lg max-w-screen px-20 ">
      <div className="container flex items-center justify-between py-6 mx-auto">
        <Link href="/" className="text-2xl font-semibold no-underline">
          Home
        </Link>
        <ArticleNav />
      </div>
    </header>
  )
}
