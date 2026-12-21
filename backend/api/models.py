
import uuid

from django.db import models
from django.contrib.auth.models import User


class BaseModel(models.Model):
    uuid = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    create_date = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Дата создания"
    )

    update_date = models.DateTimeField(
        auto_now=True,
        verbose_name="Дата обновления"
    )

    class Meta:
        abstract = True


class Author(BaseModel):
    first_name = models.CharField(
        max_length=100,
        verbose_name="Имя"
    )

    last_name = models.CharField(
        max_length=100,
        verbose_name="Фамилия"
    )

    patronymic = models.CharField(
        max_length=100,
        verbose_name="Отчество"
    )

    bio = models.TextField(
        max_length=1000,
        blank=True,
        verbose_name="Биография"
    )

    avatar = models.ImageField(
        upload_to="authors/avatars/",
        blank=True,
        null=True,
        verbose_name="Аватар"
    )

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

    class Meta:
        verbose_name = "Автор"
        verbose_name_plural = "Авторы"


class Article(BaseModel):

    class Status(models.TextChoices):
        PUBLISHED = "published", "Опубликовано"
        READY = "ready", "Подготовлено к публикации"
        DRAFT = "draft", "Черновик"

    author = models.ForeignKey(
        Author,
        on_delete=models.PROTECT,
        related_name="articles",
        verbose_name="Автор"
    )

    added_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="added_articles",
        verbose_name="Добавил"
    )

    title = models.CharField(
        max_length=255,
        verbose_name="Заголовок"
    )

    content = models.JSONField(
        verbose_name="Содержание"
    )

    cover_image = models.ImageField(
        upload_to="articles/covers/",
        blank=True,
        null=True,
        verbose_name="Обложка"
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
        verbose_name="Статус"
    )

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-create_date"]
        verbose_name = "Статья"
        verbose_name_plural = "Статьи"



# queryset = Article.objects.select_related(
#     "author",
#     "added_by"
# ).all()
