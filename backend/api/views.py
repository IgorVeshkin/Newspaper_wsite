from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser

from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
    JSONParser,
)

from .models import Article, Author
from .serializers import (
    ArticleListSerializer,
    ArticleDetailSerializer,
    ArticleManagementSerializer,
    AuthorSerializer,
    CurrentUserSerializer,
    # DashboardArticleSerializer
)

from rest_framework.response import Response

from rest_framework import status

from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import AdminTokenObtainPairSerializer

from rest_framework.views import APIView

from django.db.models import Count, Q

from .pagination import ArticlesPagination


class ArticleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API для просмотра статей
    Публичным пользователям доступны только опубликованные статьи
    Администраторам доступны все статьи
    """

    permission_classes = [AllowAny]

    lookup_field = "uuid"

    pagination_class = ArticlesPagination


    # Фильтрация статей для пользователей и администратора
    def get_queryset(self):
        queryset = Article.objects.select_related(
            "author",
            "added_by"
        )

        user = self.request.user

        if user.is_authenticated and user.is_staff:
            return queryset

        return queryset.filter(
            status=Article.Status.PUBLISHED
        )


    def get_serializer_class(self):

        if self.action == "list":
            return ArticleListSerializer

        return ArticleDetailSerializer

    
class ArticleManagementViewSet(viewsets.ModelViewSet):
    """
    API для создания, редактирования и удаления статей
    """

    queryset = Article.objects.select_related(
        "author",
        "added_by"
    )

    serializer_class = ArticleManagementSerializer

    permission_classes = [IsAdminUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    lookup_field = "uuid"

    def perform_create(self, serializer):
        serializer.save(added_by=self.request.user)


    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)

        if not serializer.is_valid():
            print("Serializer errors:", serializer.errors)
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        self.perform_create(serializer)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )


class AuthorViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer
    permission_classes = [AllowAny]


class AdminTokenObtainPairView(TokenObtainPairView):
    serializer_class = AdminTokenObtainPairSerializer


class CurrentUserView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = CurrentUserSerializer(request.user)

        return Response(serializer.data)


class DashboardGenericViewSet(viewsets.GenericViewSet):
    http_method_names = ["get", "head", "options"] # Ограничения (только GET-запрос)

    permission_classes = [IsAdminUser]

    def list(self, request):
        stats = Article.objects.aggregate(
            total=Count("uuid"),
            published=Count("uuid", filter=Q(status=Article.Status.PUBLISHED)),
            ready=Count("uuid", filter=Q(status=Article.Status.READY)),
            drafts=Count("uuid", filter=Q(status=Article.Status.DRAFT)),
        )

        # latest_articles = (
        #     Article.objects
        #     .select_related("author")
        #     .order_by("-update_date")[:5]
        # )

        # serializer = DashboardArticleSerializer(
        #     latest_articles,
        #     many=True,
        #     context={"request": request},
        # )

        return Response(stats)

        # {
        # "stats": stats,
        # "latest_articles": serializer.data,
        # }

   
class ArticleStatusViewSet(viewsets.ViewSet):
    """
    Получение списка возможных статусов для статьи
    """
    permission_classes = [AllowAny]

    def list(self, request):
        statuses = [
            {
                "title": title,
                "status": status,
            }
            for status, title in Article.Status.choices
        ]

        return Response(statuses)