from rest_framework.routers import DefaultRouter

from .views import ArticleViewSet, ArticleManagementViewSet, AuthorViewSet


router = DefaultRouter()

# Публичный API (Статьи)
router.register(
    r"articles",
    ArticleViewSet,
    basename="articles"
)

# API управления статьями
router.register(
    r"manage/articles",
    ArticleManagementViewSet,
    basename="manage-articles"
)

# Публичный API (Авторы)
router.register(
    r"authors",
    AuthorViewSet,
    basename="authors"
)


urlpatterns = router.urls