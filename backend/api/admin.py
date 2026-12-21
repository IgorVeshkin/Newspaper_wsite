from django.contrib import admin

from .models import Author, Article


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):

    list_display = (
        "uuid",
        "first_name",
        "last_name",
        "patronymic",
        "create_date",
    )

    search_fields = (
        "first_name",
        "last_name",
        "patronymic",
    )

    readonly_fields = (
        "uuid",
        "create_date",
        "update_date",
    )


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):

    list_display = (
        "uuid",
        "title",
        "author",
        "added_by",
        "status",
        "create_date",
        "update_date",
    )

    list_filter = (
        "status",
        "create_date",
        "author",
    )

    search_fields = (
        "title",
        "author__first_name",
        "author__last_name",
        "added_by__username",
    )

    readonly_fields = (
        "uuid",
        "create_date",
        "update_date",
    )

    autocomplete_fields = (
        "author",
        "added_by",
    )