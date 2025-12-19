import Link from "next/link";

export default function Footer() {
    return(
        <>
          <div className="w-full border-t border-gray-200 dark:border-gray-700 py-6 mt-5">
            <div className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Keytone Energy Drink. All rights reserved. | Do not Spam.
            </div>
            <div className="text-center text-sm text-muted-foreground mt-2">
                Created with ❤️ by <Link className="hover:underline" href={"https://kylepprofile.dev"}>Kyle Par</Link>
            </div>
          </div>
        </>
    )
}