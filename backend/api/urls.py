from rest_framework.routers import DefaultRouter

from .views import ArticleViewSet, ArticleManagementViewSet, AuthorViewSet, CurrentUserView, DashboardGenericViewSet, ArticleStatusViewSet

from django.urls import path, include

from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import AdminTokenObtainPairView


router = DefaultRouter()

# API  получения статей (пользователи и админ)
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

# Публичный API (Статусы статей)
router.register(
    "article-statuses",
    ArticleStatusViewSet,
    basename="article-statuses"
)

# Данные для панели управления (dashboard) только для администратора 
router.register(
    r"manage/dashboard",
    DashboardGenericViewSet,
    basename="dashboard",
)


urlpatterns = [
    path("token/", AdminTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("auth/me/", CurrentUserView.as_view(), name="current_user"),

    path("", include(router.urls)),
]