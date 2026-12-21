from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated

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
)

from rest_framework.response import Response

from rest_framework import status


class ArticleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Публичный API для просмотра опубликованных статей.
    """

    queryset = Article.objects.select_related(
        "author",
        "added_by"
    ).filter(
        status=Article.Status.PUBLISHED
    )

    permission_classes = [AllowAny]

    lookup_field = "uuid"

    def get_serializer_class(self):

        if self.action == "list":
            return ArticleListSerializer

        return ArticleDetailSerializer

    
class ArticleManagementViewSet(viewsets.ModelViewSet):
    """
    API для создания, редактирования и удаления статей.
    """

    queryset = Article.objects.select_related(
        "author",
        "added_by"
    )

    serializer_class = ArticleManagementSerializer

    authentication_classes = []
    permission_classes = [AllowAny]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    lookup_field = "uuid"

    def perform_create(self, serializer):
        # serializer.save(added_by=self.request.user)

        serializer.save(added_by=None)

        # user = self.request.user

        # if user.is_authenticated:
        #     serializer.save(added_by=user)
        # else:
        #     serializer.save(added_by=None)

    # def create(self, request, *args, **kwargs):
    #     print("ArticleManagementViewSet.create CALLED")
    #     print("User:", request.user)
    #     print("Authenticated:", request.user.is_authenticated)

    #     return super().create(request, *args, **kwargs)


    def create(self, request, *args, **kwargs):
        print("Request data:", request.data)

        print("FILES:", request.FILES)
        print("DATA:", request.data)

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