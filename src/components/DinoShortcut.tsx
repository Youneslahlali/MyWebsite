"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const SECRET = "dino";

/**
 * Global keyboard shortcut: type "dino" anywhere (outside of text fields)
 * to jump straight to the Dino game.
 */
export function DinoShortcut() {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === "/dino") return;

        let buffer = "";

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;

            const target = e.target as HTMLElement | null;
            if (
                target &&
                (target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
            ) {
                return;
            }

            if (e.key.length !== 1) return;

            buffer = (buffer + e.key.toLowerCase()).slice(-SECRET.length);
            if (buffer === SECRET) {
                buffer = "";
                router.push("/dino");
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [pathname, router]);

    return null;
}
