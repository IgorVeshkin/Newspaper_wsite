import { generateHTML } from "@tiptap/core";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";

import type { JSONContent } from "@tiptap/core";


const extensions = [
    StarterKit,
    Image.configure({
                inline: false,
                allowBase64: false,
            }),
    TextAlign.configure({
        types: ["heading", "paragraph"],
    }),
    Underline,
    Link,
];


export const tiptapToHtml = (content: JSONContent): string => {
    return generateHTML(content, extensions);
};