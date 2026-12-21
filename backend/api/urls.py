from rest_framework.routers import DefaultRouter

from .views import ArticleViewSet, ArticleManagementViewSet


router = DefaultRouter()

# Публичный API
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


urlpatterns = router.urls