import { useState, useRef, useEffect } from "react";

import { useEditor, EditorContent } from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";

import { 
    List, 
    ListOrdered, 
    Image as ImageIcon, 
    Quote 
} from "lucide-react";

import {
    AlignLeft,
    AlignCenter,
    AlignRight,
    AlignJustify,
} from "lucide-react";

import "./RichTextEditor.css";

interface RichTextEditorProps {
    content?: object;
    onChange?: (content: object) => void;
    onSave?: () => void;
    onCancel?: () => void;
}

import {
    Fragment,
    Slice,
} from "@tiptap/pm/model";



function RichTextEditor({
    content,
    onChange,
    onSave,
    onCancel
}: RichTextEditorProps) {

    const editor = useEditor({
        extensions: [
            StarterKit,
            Image.configure({
                inline: false,
                allowBase64: false,
            }),
            TextAlign.configure({
            types: ["heading", "paragraph"],
            defaultAlignment: "left",
            }),
        ],

        content: content || "<p>Начинайте писать...</p>",

        onUpdate: ({ editor }) => {
            onChange?.(editor.getJSON());
        },

        // Отслеживание перемещения курсора и выделения текста
        onSelectionUpdate: ({ editor }) => {
            setToolbarUpdate(prev => prev + 1);
        },

        editorProps: {
            transformPastedHTML: (html) => {
                const doc = new DOMParser().parseFromString(
                    html,
                    "text/html"
                );

                // 1. Преобразуем блоки кода в отдельные абзацы
                doc.querySelectorAll("pre").forEach((pre) => {
                    const text = pre.textContent || "";
                    const lines = text.split(/\r\n|\r|\n/);

                    const fragment = doc.createDocumentFragment();

                    lines.forEach((line) => {
                        const paragraph = doc.createElement("p");

                        if (line.trim()) {
                            paragraph.textContent = line;
                        } else {
                            paragraph.appendChild(
                                doc.createElement("br")
                            );
                        }

                        fragment.appendChild(paragraph);
                    });

                    pre.replaceWith(fragment);
                });

                // 2. Удаляем внешнее форматирование текста
                const formattingTags = [
                    "strong",
                    "b",
                    "em",
                    "i",
                    "u",
                    "s",
                    "strike",
                    "del",
                    "code",
                    "font",
                ];

                formattingTags.forEach((tag) => {
                    doc.querySelectorAll(tag).forEach((element) => {
                        // Убираем тег, но сохраняем его текст и содержимое
                        element.replaceWith(
                            ...Array.from(element.childNodes)
                        );
                    });
                });


                // 3. Преобразуем все заголовки в обычные абзацы
                doc.body.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
                    const paragraph = doc.createElement("p");

                    while (heading.firstChild) {
                        paragraph.appendChild(heading.firstChild);
                    }

                    heading.replaceWith(paragraph);
                });

                // 4. Удаляем CSS-оформление и служебные атрибуты
                doc.body.querySelectorAll("*").forEach((element) => {
                    element.removeAttribute("style");
                    element.removeAttribute("class");
                    element.removeAttribute("id");
                    element.removeAttribute("color");
                    element.removeAttribute("face");
                    element.removeAttribute("size");

                    Array.from(element.attributes).forEach((attribute) => {
                        if (
                            attribute.name.startsWith("data-") ||
                            attribute.name.startsWith("on")
                        ) {
                            element.removeAttribute(attribute.name);
                        }
                    });
                });

                // 5. Удаляем таблицы стилей и скрипты
                doc.querySelectorAll("style, script").forEach((element) => {
                    element.remove();
                });

                return doc.body.innerHTML;
            },

            clipboardTextParser: (text, $context, plain, view) => {
                // 6. Обрабатываем обычный текст из буфера обмена
                const lines = text.split(/\r\n|\r|\n/);

                const paragraphs = lines.map((line) => {
                    const paragraph = view.state.schema.nodes.paragraph;

                    if (!line.trim()) {
                        return paragraph.create();
                    }

                    return paragraph.create(
                        null,
                        view.state.schema.text(line)
                    );
                });

                return new Slice(
                    Fragment.fromArray(paragraphs),
                    0,
                    0
                );
            },
        },
        
    });


    console.log("Структура редактора:", editor?.getJSON());


    if (!editor) {
        return null;
    }

    const [toolbarUpdate, setToolbarUpdate] = useState(0);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file || !editor) return;

        // Проверяем тип файла
        if (!file.type.startsWith("image/")) {
            alert("Please select an image");
            return;
        }

        // Создаём временный URL изображения
        const imageUrl = URL.createObjectURL(file);

        // Вставляем изображение в редактор
        editor.chain().focus().setImage({
            src: imageUrl,
            alt: file.name,
            width: 400,
            height: 300,
        }).run();

        // Позволяем повторно выбрать тот же файл
        event.target.value = "";
    };



    return (
        <div className="editor-container">

            <div className="editor-toolbar">

                <button
                    onClick={() =>
                        editor.chain().focus().toggleBold().run()
                    }
                    className={
                        editor.isActive("bold") ? "active" : ""
                    }
                >
                    <b>Ж</b>
                </button>

                <button
                    onClick={() =>
                        editor.chain().focus().toggleItalic().run()
                    }
                    className={
                        editor.isActive("italic") ? "active" : ""
                    }
                >
                    <i>К</i>
                </button>

                <button
                    onClick={() =>
                        editor.chain().focus().toggleUnderline().run()
                    }
                    className={
                        editor.isActive("underline") ? "active" : ""
                    }
                >
                    <u>Ч</u>
                </button>

                <select
                    value={
                        editor.isActive("heading")
                            ? `h${editor.getAttributes("heading").level}`
                            : "paragraph"
                    }
                    onMouseDown={() => {
                        // Сохраняем фокус редактора до открытия списка
                    }}
                    onChange={(event) => {
                        const value = event.target.value;

                        if (value === "paragraph") {
                            editor.chain().focus().setParagraph().run();
                        } else {
                            editor.chain().focus().setHeading({
                                level: Number(value.replace("h", "")) as 1 | 2 | 3 | 4 | 5 | 6,
                            }).run();
                        }
                    }}
                >
                    <option value="paragraph">Обычный текст</option>
                    <option value="h1">Заголовок 1</option>
                    <option value="h2">Заголовок 2</option>
                    <option value="h3">Заголовок 3</option>
                    <option value="h4">Заголовок 4</option>
                    <option value="h5">Заголовок 5</option>
                    <option value="h6">Заголовок 6</option>
                </select>

                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                    className={editor.isActive("bulletList") ? "active" : ""}
                >
                    <List size={18} />
                </button>

                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                    className={editor.isActive("orderedList") ? "active" : ""}
                >
                    <ListOrdered size={18} />
                </button>

                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                    }
                    className={editor.isActive("blockquote") ? "active" : ""}
                >
                    <Quote size={18} />
                </button>
                    
                {/* Добавить изображение */}
                <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <ImageIcon size={18} />
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageUpload}
                />

                {/* Позиционирование текста */}
                <button
                    type="button"
                    title="Align left"
                    onClick={() =>
                        editor.chain().focus().setTextAlign("left").run()
                    }
                    className={
                        editor.isActive({ textAlign: "left" }) ||
                        !editor.getAttributes("paragraph").textAlign
                            ? "active"
                            : ""
                    }
                >
                    <AlignLeft size={18} />
                </button>

                <button
                    type="button"
                    title="Align center"
                    onClick={() =>
                        editor.chain().focus().setTextAlign("center").run()
                    }
                    className={
                        editor.isActive({ textAlign: "center" }) ? "active" : ""
                    }
                >
                    <AlignCenter size={18} />
                </button>

                <button
                    type="button"
                    title="Align right"
                    onClick={() =>
                        editor.chain().focus().setTextAlign("right").run()
                    }
                    className={
                        editor.isActive({ textAlign: "right" }) ? "active" : ""
                    }
                >
                    <AlignRight size={18} />
                </button>

                <button
                    type="button"
                    title="Justify"
                    onClick={() =>
                        editor.chain().focus().setTextAlign("justify").run()
                    }
                    className={
                        editor.isActive({ textAlign: "justify" }) ? "active" : ""
                    }
                >
                    <AlignJustify size={18} />
                </button>


                {/* Кнопки действий над статьей */}
                <div className="ms-auto d-flex align-items-center gap-2">

                    <button
                        type="button"
                        className="btn btn-light border-secondary border-opacity-50 text-black"
                        onClick={onCancel}
                    >
                        Отмена
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={onSave}
                    >
                        Сохранить
                    </button>

                </div>


            </div>
            
            <div className="editor-content-wrapper">
                <EditorContent editor={editor} />
            </div>
            

        </div>
    );
}

export default RichTextEditor;