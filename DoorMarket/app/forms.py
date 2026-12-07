from django import forms
from django.contrib.auth.forms import AuthenticationForm, UserCreationForm
from django.core.validators import MinLengthValidator
from django.utils.translation import gettext_lazy as _
from .models import Comment
from .models import Blog, Category, Product


class BootstrapAuthenticationForm(AuthenticationForm):
    """Форма входа. Надписи полей — на русском (лабораторная работа 3)."""
    username = forms.CharField(max_length=254,
                               label='Логин',
                               widget=forms.TextInput({
                                   'class': 'form-control',
                                   'placeholder': 'Логин'}))
    password = forms.CharField(label=_("Пароль"),
                               widget=forms.PasswordInput({
                                   'class': 'form-control',
                                   'placeholder': 'Пароль'}))


# ЛР 3 / практикум 6: базовая форма Django проверяет логин и пароль на сервере.
class RegistrationForm(UserCreationForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].validators.append(MinLengthValidator(3))
        self.fields['username'].widget.attrs['minlength'] = 3
        self.fields['password1'].widget.attrs['minlength'] = 8


# Практикум 5: текстовый ввод, radio, checkbox, список и textarea.
class FeedbackForm(forms.Form):
    name = forms.CharField(label='Ваше имя', max_length=80)
    email = forms.EmailField(label='Электронная почта', required=False)
    recommend = forms.ChoiceField(
        label='Порекомендуете салон знакомым?',
        choices=(('yes', 'Да'), ('maybe', 'Пока не уверен'), ('no', 'Нет')),
        widget=forms.RadioSelect,
    )
    interests = forms.MultipleChoiceField(
        label='Какие двери вас интересуют?',
        choices=(
            ('interior', 'Межкомнатные'),
            ('entrance', 'Входные'),
            ('sliding', 'Раздвижные системы'),
        ),
        widget=forms.CheckboxSelectMultiple,
        required=False,
    )
    rating = forms.ChoiceField(
        label='Оцените сайт',
        choices=(('5', 'Отлично'), ('4', 'Хорошо'), ('3', 'Нормально'), ('2', 'Плохо')),
    )
    wishes = forms.CharField(
        label='Пожелания и комментарии',
        max_length=1000,
        required=False,
        widget=forms.Textarea(attrs={'rows': 4}),
    )


# ЛР 5 / практикум 9: ModelForm строит форму по полю text модели Comment.
class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ('text',)
        labels = {'text': "Комментарий"}


# ЛР 6 / практикум 10: ModelForm принимает файл изображения статьи.
class BlogForm(forms.ModelForm):
    class Meta:
        model = Blog
        fields = ('title', 'description', 'image', 'content')
        widgets = {'image': forms.ClearableFileInput(attrs={'accept': 'image/*'})}
        labels = {
            'title': 'Заголовок',
            'description': 'Краткое содержание',
            'image': 'Картинка',
            'content': 'Полное содержание',
        }


# ЛР 11 «Каталог»: отдельные формы для категории и товара.
class CategoryForm(forms.ModelForm):
    class Meta:
        model = Category
        fields = ('name', 'description')
        labels = {
            'name': 'Название',
            'description': 'Описание',
        }


class ProductForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = ('name', 'short_description', 'full_description', 'price', 'image', 'category')
        widgets = {'image': forms.ClearableFileInput(attrs={'accept': 'image/*'})}
        labels = {
            'name': 'Название',
            'short_description': 'Краткое описание',
            'full_description': 'Полное описание',
            'price': 'Цена',
            'image': 'Картинка',
            'category': 'Категория',
        }
