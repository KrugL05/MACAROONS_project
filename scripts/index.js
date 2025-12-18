'use strict';

new WOW({
    animateClass: 'animate__animated'
}).init();

//Добавление функционала кнопки "заказать"(от себя)
let productInput = $('.order__form__choice__input')
$('.product__btn').click((e)=> {
    productInput.val($(e.target).parents('.product').find('.product__title').text());
    $('.order')[0].scrollIntoView({ behavior: "smooth"});
})

//Переписал открытие/закрытие бургерного меню на Jquery
let menu = $('#menu');

$('#header__burger').on('click', function () {
    menu.addClass('open');
});

menu.on('click', '*', function () {
    menu.removeClass('open');
});

//Реализация валидации формы
let loader = $('.loader');
let formSuccess = $('.form__success');
$('#order__form__btn').click(function () {
    let option = $('#option');
    let name = $('#name');
    let phone = $('#phone');
    let hasError = false;
    loader.css('display', 'flex');

    $('.error-input').hide()
    if (!option.val()) {
        option.next().show()
        option.css('border-color', 'red');
        hasError = true;
        loader.hide()
    }
    if (!name.val()) {
        name.next().show()
        name.css('border-color', 'red');
        hasError = true;
        loader.hide()
    }
    if (!phone.val()) {
        phone.next().show()
        phone.css('border-color', 'red');
        hasError = true;
        loader.hide()
    }

    if (!hasError) {
        $.ajax({
            method: 'POST',
            url: 'https://testologia.ru/checkout',
            data: {product: option.val(), name: name.val(), phone: phone.val()},
        }).done(function (response) {
            console.log(response);
            loader.hide();
            if (response.success) {
                $('.order__title').css('display', 'none');
                $('.order__description').css('display', 'none');
                $('.order__form').css('display', 'none');
                formSuccess.css('display', 'flex');
                formSuccess.addClass('wow animate__fadeIn data-wow-duration="2s"');
            }
            else{
                alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
            }
        });
    }

})

//Реализация слайдера

$('.products__range').slick({
    arrows: true,
    infinite: true,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    zIndex: 1000,
    responsive: [
        {
            breakpoint: 1248,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1,
            }
        },
        {
            breakpoint: 1075,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            }
        },
        {
            breakpoint: 620,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        }

    ]
});

//полноэкранные картинки
let $mainImage = $('.main__image__img');
let $prosImage = $('.pros__image__img');
let $orderImage = $('.order__macaroons')

$mainImage.viewer({
    viewed: function() {
        $mainImage.viewer('zoomTo', 1);
    }
});
$prosImage.viewer({
    viewed: function() {
        $prosImage.viewer('zoomTo', 1);
    }
});
$orderImage.viewer({
    viewed: function() {
        $orderImage.viewer('zoomTo', 1);
    }
});
$('#products__images').viewer();
//добавляем всем кнопкам ховер
let buttons = $('.btn')
buttons.addClass('hvr-pulse-grow')