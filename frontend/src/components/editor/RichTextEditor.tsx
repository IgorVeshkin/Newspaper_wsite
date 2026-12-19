import { useRef } from "react";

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
}

function RichTextEditor({
    content,
    onChange,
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
            }),
        ],

        content: content || "<p>Начинайте писать...</p>",

        onUpdate: ({ editor }) => {
            onChange?.(editor.getJSON());
        },
    });

    if (!editor) {
        return null;
    }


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


    const handleSave = () => {
        alert("По нажатию на эту кнопку будет происходить сохранение статьи")
    }

    const handleCancel = () => {
        alert("По нажатию на эту кнопку будет происходить отмена изменения содержимого статьи")
    }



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

                <button
                    onClick={() =>
                        editor.chain().focus().toggleHeading({
                            level: 2,
                        }).run()
                    }
                >
                    H2
                </button>

                <button
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    <List size={18} />
                </button>

                <button
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                >
                    <ListOrdered size={18} />
                </button>

                <button
                    onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                    }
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
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().setTextAlign("left").run()}
                    className={editor.isActive({ textAlign: "left" }) ? "active" : ""}
                >
                    <AlignLeft size={18} />
                </button>

                <button
                    type="button"
                    title="Align center"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().setTextAlign("center").run()}
                >
                    <AlignCenter size={18} />
                </button>

                <button
                    type="button"
                    title="Align right"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().setTextAlign("right").run()}
                >
                    <AlignRight size={18} />
                </button>

                <button
                    type="button"
                    title="Justify"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().setTextAlign("justify").run()}
                >
                    <AlignJustify size={18} />
                </button>


                {/* Кнопки действий над статьей */}
                <div className="ms-auto d-flex align-items-center gap-2">

                    <button
                        type="button"
                        className="btn btn-light border-secondary border-opacity-50 text-black"
                        onClick={handleCancel}
                    >
                        Отмена
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleSave}
                    >
                        {/* <i className="bi bi-floppy me-1"></i> */}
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