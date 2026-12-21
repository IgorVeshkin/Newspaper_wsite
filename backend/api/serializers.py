from rest_framework import serializers

from .models import Author, Article


from rest_framework import serializers
from django.utils import formats, timezone, translation


class RussianDateTimeField(serializers.DateTimeField):

    def to_representation(self, value):
        if not value:
            return None

        with translation.override("ru"):
            value = timezone.localtime(value)

            return formats.date_format(
                value,
                "d F Y"
            )

class AuthorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Author
        fields = "__all__"

        read_only_fields = (
            "uuid",
            "create_date",
            "update_date",
        )


class ArticleListSerializer(serializers.ModelSerializer):

    create_date = RussianDateTimeField(
        format="%d %B %Y",
        read_only=True
    )

    update_date = RussianDateTimeField(
        format="%d %B %Y",
        read_only=True
    )

    author_name = serializers.SerializerMethodField()
    added_by_username = serializers.CharField(
        source="added_by.username",
        read_only=True
    )

    content = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = "__all__"

    def get_author_name(self, obj):
        return f"{obj.author.last_name} {obj.author.first_name} {obj.author.patronymic}"

    def get_content(self, obj):
        text = self.extract_text(obj.content)

        max_length = 300

        if len(text) > max_length:
            return text[:max_length].rstrip() + "..."

        return text

    def extract_text(self, node):
        """
        Рекурсивно извлекает текст из структуры Tiptap JSON.
        """

        if isinstance(node, dict):
            if node.get("type") == "text":
                return node.get("text", "")

            return " ".join(
                filter(
                    None,
                    (
                        self.extract_text(child)
                        for child in node.get("content", [])
                    )
                )
            )

        if isinstance(node, list):
            return " ".join(
                filter(None, (self.extract_text(child) for child in node))
            )

        return ""


class ArticleDetailSerializer(serializers.ModelSerializer):

    create_date = RussianDateTimeField(
        format="%d %B %Y",
        read_only=True
    )

    update_date = RussianDateTimeField(
        format="%d %B %Y",
        read_only=True
    )

    author_name = serializers.SerializerMethodField()

    added_by_username = serializers.CharField(
        source="added_by.username",
        read_only=True
    )

    class Meta:
        model = Article
        fields = "__all__"

    def get_author_name(self, obj):
        return f"{obj.author.last_name} {obj.author.first_name} {obj.author.patronymic}"


class ArticleManagementSerializer(serializers.ModelSerializer):

    author_name = serializers.SerializerMethodField(read_only=True)
    added_by_username = serializers.CharField(
        source="added_by.username",
        read_only=True
    )

    class Meta:
        model = Article
        fields = "__all__"
        read_only_fields = (
            "uuid",
            "create_date",
            "update_date",
            "added_by",
        )

    def get_author_name(self, obj):
        return f"{obj.author.last_name} {obj.author.first_name} {obj.author.patronymic}".strip()


class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = ["uuid", "last_name", "patronymic", "first_name"]