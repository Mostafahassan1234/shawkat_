(function ($) {
    "use strict";
    
    // Products data - available on all pages with additional fields for filtering
var products = [
        { id: 1, name: 'بواجي كامل تويوتا كورولا 2020', price: 1200, oldPrice: 1500, image: 'img/product-1.jpg', category: 'محركات', condition: 'جديد', brand: 'تويوتا' },
        { id: 2, name: 'ديسك فرامل أمامي هيونداي 2018', price: 2500, oldPrice: 3000, image: 'img/product-2.jpg', category: 'فرامل', condition: 'مستعمل ممتاز', brand: 'هيونداي' },
        { id: 3, name: 'إطار ميشلان 205/55R16', price: 4000, oldPrice: 4200, image: 'img/product-3.jpg', category: 'إطارات', condition: 'جديد', brand: 'ميشلان' },
        { id: 4, name: 'زيت محرك 5W30 توتال كوانتوم', price: 3500, oldPrice: 4500, image: 'img/product-4.jpg', category: 'زيوت', condition: 'أصلي', brand: 'توتال' },
        { id: 5, name: 'بطارية 60Ah فالكون', price: 6500, oldPrice: 7000, image: 'img/product-5.jpg', category: 'بطاريات', condition: 'جديدة', brand: 'فالكون' },
        { id: 6, name: 'فلتر هواء كيا سيراتو', price: 5000, oldPrice: 5500, image: 'img/product-6.jpg', category: 'فلاتر', condition: 'أصلي', brand: 'كيا' },
        { id: 7, name: 'ديسك فرامل خلفي نيسان صني', price: 2000, oldPrice: 2200, image: 'img/product-7.jpg', category: 'فرامل', condition: 'مستعمل نظيف', brand: 'نيسان' },
        { id: 8, name: 'شمعات إشعال بوش 4 قطع', price: 1400, oldPrice: 1800, image: 'img/product-8.jpg', category: 'محركات', condition: 'جديدة', brand: 'بوش' },
        { id: 9, name: 'بمب وقود هيونداي إكسنت', price: 3230, oldPrice: 2400, image: 'img/product_1.jpg', category: 'خزان وقود', condition: 'مستعمل ممتاز', brand: 'هيونداي' },
        { id: 10, name: 'بكبكات تكييف تويوتا أف', price: 3800, oldPrice: 4000, image: 'img/product_2.jpg', category: 'تكييف', condition: 'جديد', brand: 'تويوتا' },
        { id: 11, name: 'فلتر زيت موتركرافت', price: 2000, oldPrice: 2300, image: 'img/product_3.jpg', category: 'فلاتر', condition: 'أصلي', brand: 'موتركرافت' },
        { id: 12, name: 'مبرد زيت محرك فولفو', price: 3000, oldPrice: 3800, image: 'img/product_4.jpg', category: 'محركات', condition: 'مستعمل جيد', brand: 'فولفو' },
        { id: 13, name: 'راديتر تبريد هوندا سيفيك', price: 6500, oldPrice: 7000, image: 'img/product_5.jpg', category: 'تبريد', condition: 'جديد', brand: 'هوندا' },
        { id: 14, name: 'مصعد زجاج كهربائي BMW', price: 9000, oldPrice: 9500, image: 'img/product_6.jpg', category: 'إكسسوارات', condition: 'أصلي مستورد', brand: 'BMW' },
        { id: 15, name: 'خراطيم تكييف ميتسوبيشي', price: 2500, oldPrice: 3000, image: 'img/product_7.jpg', category: 'تكييف', condition: 'جديد', brand: 'ميتسوبيشي' },
        { id: 16, name: 'سير تيمر رينولت مغان', price: 1500, oldPrice: 1900, image: 'img/product_8.avif', category: 'محركات', condition: 'أصلي', brand: 'رينولت' }
    ];

    // Get cart from localStorage
    function getCart() {
        var cart = localStorage.getItem('tifaCart');
        return cart ? JSON.parse(cart) : [];
    }

    // Save cart to localStorage
    function saveCart(cart) {
        localStorage.setItem('tifaCart', JSON.stringify(cart));
        updateCartCount();
    }

    // Update cart count in header
    function updateCartCount() {
        var cart = getCart();
        var totalItems = 0;
        cart.forEach(function(item) {
            totalItems += item.quantity;
        });
        $('.cart-badge, .badge').each(function() {
            $(this).text(totalItems);
        });
    }

    // Show toast notification
    function showToast(message, type) {
        type = type || 'success';
        var toastHtml = '<div class="toast-notification toast-' + type + '">' + message + '</div>';
        $('body').append(toastHtml);
        setTimeout(function() {
            $('.toast-notification').addClass('show');
        }, 100);
        setTimeout(function() {
            $('.toast-notification').removeClass('show');
            setTimeout(function() {
                $('.toast-notification').remove();
            }, 300);
        }, 3000);
    }

    // Add product to cart
    window.addToCart = function(productId) {
        var product = products.find(function(p) { return p.id === productId; });
        if (!product) return;

        var cart = getCart();
        var existingItem = cart.find(function(item) { return item.id === productId; });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveCart(cart);
        showToast('تمت إضافة ' + product.name + ' للسلة!', 'success');
    };

    // Remove from cart
    window.removeFromCart = function(productId) {
        var cart = getCart();
        cart = cart.filter(function(item) { return item.id !== productId; });
        saveCart(cart);
        renderCart();
    };

    // Update quantity
    window.updateQuantity = function(productId, change) {
        var cart = getCart();
        var item = cart.find(function(i) { return i.id === productId; });
        
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(function(i) { return i.id !== productId; });
            }
        }
        
        saveCart(cart);
        renderCart();
    };

    // Calculate totals
    function calculateTotals() {
        var cart = getCart();
        var subtotal = 0;
        cart.forEach(function(item) {
            subtotal += item.price * item.quantity;
        });
        var shipping = cart.length > 0 ? 50 : 0; // 50 EGP shipping
        var total = subtotal + shipping;
        
        return { subtotal: subtotal, shipping: shipping, total: total };
    };

    // Format price
    function formatPrice(price) {
        return price.toLocaleString('ar-EG') + ' ج.م';
    }

    // Render cart items (for cart.html)
    window.renderCart = function() {
        var cart = getCart();
        var tbody = $('.cart-items tbody');
        
        if (!tbody.length) return;
        
        if (cart.length === 0) {
            tbody.html('<tr><td colspan="5" class="text-center py-5"><h4>السلة فارغة</h4><p class="text-muted">لم تقم بإضافة أي منتجات بعد</p><a href="shop.html" class="btn btn-primary mt-3">تصفح المنتجات</a></td></tr>');
            $('.cart-summary').hide();
            return;
        }

        $('.cart-summary').show();
        
        var html = '';
        cart.forEach(function(item) {
            var itemTotal = item.price * item.quantity;
            html += '<tr data-id="' + item.id + '">';
            html += '<td class="align-middle"><img src="' + item.image + '" alt="" style="width: 50px;"> ' + item.name + '</td>';
            html += '<td class="align-middle">' + formatPrice(item.price) + '</td>';
            html += '<td class="align-middle">';
            html += '<div class="input-group quantity mx-auto" style="width: 100px;">';
            html += '<div class="input-group-btn">';
            html += '<button class="btn btn-sm btn-primary btn-minus" onclick="updateQuantity(' + item.id + ', -1)">';
            html += '<i class="fa fa-minus"></i>';
            html += '</button>';
            html += '</div>';
            html += '<input type="text" class="form-control form-control-sm bg-secondary text-center" value="' + item.quantity + '" readonly>';
            html += '<div class="input-group-btn">';
            html += '<button class="btn btn-sm btn-primary btn-plus" onclick="updateQuantity(' + item.id + ', 1)">';
            html += '<i class="fa fa-plus"></i>';
            html += '</button>';
            html += '</div>';
            html += '</div>';
            html += '</td>';
            html += '<td class="align-middle cart-item-total">' + formatPrice(itemTotal) + '</td>';
            html += '<td class="align-middle"><button class="btn btn-sm btn-primary" onclick="removeFromCart(' + item.id + ')"><i class="fa fa-times"></i></button></td>';
            html += '</tr>';
        });
        
        tbody.html(html);
        
        // Update totals
        var totals = calculateTotals();
        $('.subtotal').text(formatPrice(totals.subtotal));
        $('.shipping').text(formatPrice(totals.shipping));
        $('.cart-total').text(formatPrice(totals.total));
        
        // Update checkout page totals if present
        if ($('.checkout-subtotal').length > 0) {
            $('.checkout-subtotal').text(formatPrice(totals.subtotal));
            $('.checkout-shipping').text(formatPrice(totals.shipping));
            $('.checkout-total').text(formatPrice(totals.total));
        }
    };

    // Wishlist functionality
    function getWishlist() {
        var wishlist = localStorage.getItem('tifaWishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    function saveWishlist(wishlist) {
        localStorage.setItem('tifaWishlist', JSON.stringify(wishlist));
        updateWishlistCount();
    }

    function updateWishlistCount() {
        var wishlist = getWishlist();
        $('.wishlist-badge').each(function() {
            $(this).text(wishlist.length);
        });
    }

    window.addToWishlist = function(productId) {
        var product = products.find(function(p) { return p.id === productId; });
        if (!product) return;

        var wishlist = getWishlist();
        var existingItem = wishlist.find(function(item) { return item.id === productId; });

        if (existingItem) {
            showToast(product.name + ' موجود بالفعل في المفضلة', 'warning');
            return;
        }

        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });

        saveWishlist(wishlist);
        showToast('تمت إضافة ' + product.name + ' للمفضلة!', 'success');
    };

    window.removeFromWishlist = function(productId) {
        var wishlist = getWishlist();
        wishlist = wishlist.filter(function(item) { return item.id !== productId; });
        saveWishlist(wishlist);
        if ($('.wishlist-items').length > 0) {
            renderWishlist();
        }
    };

    window.renderWishlist = function() {
        var wishlist = getWishlist();
        var tbody = $('.wishlist-items tbody');
        
        if (!tbody.length) return;
        
        if (wishlist.length === 0) {
            tbody.html('<tr><td colspan="4" class="text-center py-5"><h4>المفضلة فارغة</h4><p class="text-muted">لم تقم بإضافة أي منتجات للمفضلة بعد</p><a href="shop.html" class="btn btn-primary mt-3">تصفح المنتجات</a></td></tr>');
            return;
        }
        
        var html = '';
        wishlist.forEach(function(item) {
            html += '<tr data-id="' + item.id + '">';
            html += '<td class="align-middle"><img src="' + item.image + '" alt="" style="width: 50px;"> ' + item.name + '</td>';
            html += '<td class="align-middle">' + formatPrice(item.price) + '</td>';
            html += '<td class="align-middle"><button class="btn btn-sm btn-primary" onclick="addToCart(' + item.id + ')"><i class="fa fa-shopping-cart"></i> إضافة للسلة</button></td>';
            html += '<td class="align-middle"><button class="btn btn-sm btn-danger" onclick="removeFromWishlist(' + item.id + ')"><i class="fa fa-times"></i></button></td>';
            html += '</tr>';
        });
        
        tbody.html(html);
    };

    // Search functionality
    window.searchProducts = function(query) {
        if (!query || query.trim() === '') {
            return products;
        }
        
        query = query.toLowerCase().trim();
        return products.filter(function(product) {
            return product.name.toLowerCase().includes(query) || 
                   product.category.toLowerCase().includes(query);
        });
    };

    // Filter products by category
    window.filterByCategory = function(category) {
        if (!category || category === 'all') {
            return products;
        }
        return products.filter(function(product) {
            return product.category === category;
        });
    };

    // Filter products in shop page
    window.filterProducts = function() {
        var filteredProducts = products.slice();
        
        // Filter by price
        var priceRanges = [];
        if ($('#price-1').is(':checked')) priceRanges.push({min: 0, max: 1000});
        if ($('#price-2').is(':checked')) priceRanges.push({min: 2000, max: 10000});
        if ($('#price-3').is(':checked')) priceRanges.push({min: 11000, max: 12000});
        
        if (priceRanges.length > 0) {
            filteredProducts = filteredProducts.filter(function(product) {
                return priceRanges.some(function(range) {
                    return product.price >= range.min && product.price <= range.max;
                });
            });
        }
        
        // Filter by color
        var colors = [];
        if ($('#color-1').is(':checked')) colors.push('أسود');
        if ($('#color-2').is(':checked')) colors.push('أبيض');
        if ($('#color-3').is(':checked')) colors.push('أحمر');
        if ($('#color-4').is(':checked')) colors.push('أزرق');
        if ($('#color-5').is(':checked')) colors.push('أخضر');
        
        if (colors.length > 0) {
            filteredProducts = filteredProducts.filter(function(product) {
                return colors.includes(product.color);
            });
        }
        
        // Filter by size
        var sizes = [];
        if ($('#size-1').is(':checked')) sizes.push('XS');
        if ($('#size-2').is(':checked')) sizes.push('S');
        if ($('#size-3').is(':checked')) sizes.push('M');
        if ($('#size-4').is(':checked')) sizes.push('L');
        if ($('#size-5').is(':checked')) sizes.push('XL');
        
        if (sizes.length > 0) {
            filteredProducts = filteredProducts.filter(function(product) {
                return sizes.includes(product.size);
            });
        }
        
        return filteredProducts;
    };

    // Render products in shop page
    window.renderShopProducts = function(productList) {
        var container = $('.shop-products');
        if (!container.length) return;
        
        if (!productList || productList.length === 0) {
            container.html('<div class="col-12 text-center py-5"><h4>لا توجد منتجات تطابق معايير البحث</h4></div>');
            return;
        }
        
        var html = '';
        productList.forEach(function(product) {
            html += '<div class="col-lg-3 col-md-6 col-sm-12 pb-1">';
            html += '<div class="card product-item border-0 mb-4">';
            html += '<div class="card-header product-img position-relative overflow-hidden bg-transparent border p-0">';
            html += '<img class="img-fluid w-100" src="' + product.image + '" alt="' + product.name + '">';
            html += '</div>';
            html += '<div class="card-body border-left border-right text-center p-0 pt-4 pb-3">';
            html += '<h6 class="text-truncate mb-3">' + product.name + '</h6>';
            html += '<div class="d-flex justify-content-center">';
            html += '<h6>' + formatPrice(product.price) + '</h6>';
            if (product.oldPrice) {
                html += '<h6 class="text-muted mr-2"><del>' + formatPrice(product.oldPrice) + '</del></h6>';
            }
            html += '</div>';
            html += '</div>';
            html += '<div class="card-footer d-flex justify-content-between bg-light border">';
            html += '<a href="shop.html?product=' + product.id + '" class="btn btn-sm text-dark p-0"><i class="fas fa-eye text-primary mr-1"></i>عرض التفاصيل</a>';
            html += '<a href="javascript:void(0)" class="btn btn-sm text-dark p-0 add-to-cart" data-id="' + product.id + '"><i class="fas fa-shopping-cart text-primary mr-1"></i>إضافة للسلة</a>';
            html += '</div>';
            html += '</div>';
            html += '</div>';
        });
        
        container.html(html);
        
        // Reattach add to cart handlers
        $('.add-to-cart').off('click').on('click', function() {
            var productId = $(this).data('id');
            addToCart(productId);
        });
    };

    // Update auth buttons based on login state
    function updateAuthButtons() {
        var user = localStorage.getItem('tifaUser');
        var authContainer = $('#auth-buttons');
        
        if (!authContainer.length) return;
        
        if (user) {
            var userData = JSON.parse(user);
            authContainer.html(
                '<a href="index.html" class="nav-item nav-link" id="user-name">' + userData.name + '</a>' +
                '<a href="#" class="nav-item nav-link" id="logout-btn">تسجيل خروج</a>'
            );
        } else {
            authContainer.html(
                '<a href="login.html" class="nav-item nav-link" id="login-btn">تسجيل الدخول</a>'
            );
        }
    }

    // Logout function
    window.logout = function() {
        localStorage.removeItem('tifaUser');
        updateAuthButtons();
        showToast('تم تسجيل الخروج بنجاح', 'success');
    };

// Contact form handler - sends via WhatsApp
    window.submitContactForm = function(formData) {
        var message = 'مرحبا شوكت قطع غيار، أريد الاستفسار عن المنتجات: مرحبا، أنا ' + formData.name + '%0A';
        message += 'البريد الإلكتروني: ' + formData.email + '%0A';
        message += 'الموضوع: ' + formData.subject + '%0A';
        message += 'الرسالة: ' + formData.message + '%0A';
        
        var whatsappUrl = 'https://wa.me/201286500008?text=' + message;
        window.open(whatsappUrl, '_blank');
        
        showToast('سيتم فتح WhatsApp لإرسال رسالتك', 'success');
        return true;
    };


    // Newsletter subscription
    window.subscribeNewsletter = function(email) {
        var subscribers = JSON.parse(localStorage.getItem('tifaNewsletter') || '[]');
        
        if (subscribers.includes(email)) {
            showToast('البريد الإلكتروني مسجل بالفعل', 'warning');
            return false;
        }
        
        subscribers.push(email);
        localStorage.setItem('tifaNewsletter', JSON.stringify(subscribers));
        showToast('شكرا لك! تم تسجيلك في النشرة البريدية بنجاح', 'success');
        return true;
    };

// Checkout form handler - sends order via WhatsApp
    window.submitCheckout = function(formData) {
        var cart = getCart();
        
        if (cart.length === 0) {
            showToast('السلة فارغة! أضف منتجات قبل إتمام الطلب', 'warning');
            return false;
        }
        
        var message = 'مرحبا شوكت قطع غيار، أريد الاستفسار عن المنتجات والطلب التالي: طلب جديد من: ' + formData.firstName + ' ' + formData.lastName + '%0A';
        message += 'رقم الهاتف: ' + formData.phone + '%0A';
        message += 'العنوان: ' + formData.address1 + '، ' + formData.city + '، ' + formData.country + '%0A';
        message += '%0A--- تفاصيل الطلب ---%0A';
        
        var total = 0;
        cart.forEach(function(item) {
            var itemTotal = item.price * item.quantity;
            message += '- ' + item.name + ' × ' + item.quantity + ' = ' + itemTotal + ' ج.م%0A';
            total += itemTotal;
        });
        
        var shipping = 50;
        total += shipping;
        
        message += '%0Aالشحن: ' + shipping + ' ج.م%0A';
        message += 'الإجمالي: ' + total + ' ج.م%0A';
        
        var whatsappUrl = 'https://wa.me/201286500008?text=' + message;
        window.open(whatsappUrl, '_blank');
        
        // Clear cart after order
        saveCart([]);
        
        showToast('سيتم فتح WhatsApp لإرسال طلبك', 'success');
        return true;
    };

    // Initialize on page load
    $(document).ready(function() {
        // Add CSS for toast notifications
        if ($('#toast-styles').length === 0) {
            $('head').append('<style id="toast-styles">' +
                '.toast-notification { position: fixed; top: 20px; left: 50%; transform: translateX(-50%) translateY(-100px); background: #333; color: #fff; padding: 15px 25px; border-radius: 5px; z-index: 9999; transition: transform 0.3s ease-in-out; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }' +
                '.toast-notification.show { transform: translateX(-50%) translateY(0); }' +
                '.toast-notification.toast-success { background: #28a745; }' +
                '.toast-notification.toast-warning { background: #ffc107; color: #333; }' +
                '.toast-notification.toast-error { background: #dc3545; }' +
                '</style>');
        }
        
        updateCartCount();
        updateWishlistCount();
        updateAuthButtons();
        
        // Render cart if on cart page
        if ($('.cart-items').length > 0) {
            renderCart();
        }
        
        // Render wishlist if on wishlist page
        if ($('.wishlist-items').length > 0) {
            renderWishlist();
        }
        
        // Add click handlers to add to cart buttons
        $('.add-to-cart').on('click', function() {
            var productId = $(this).data('id');
            addToCart(productId);
        });
        
        // Add click handlers to wishlist buttons
        $('.add-to-wishlist').on('click', function() {
            var productId = $(this).data('id');
            addToWishlist(productId);
        });
        
        // Handle logout button click
        $(document).on('click', '#logout-btn', function(e) {
            e.preventDefault();
            logout();
        });
        
        // Search functionality - form submit
        $('.search-form').on('submit', function(e) {
            e.preventDefault();
            var query = $(this).find('input[type="text"]').val();
            if (query) {
                window.location.href = 'shop.html?search=' + encodeURIComponent(query);
            }
        });
        
        // Search input on Enter key
        $('.search-input').on('keyup', function(e) {
            if (e.key === 'Enter') {
                var query = $(this).val();
                if (query) {
                    window.location.href = 'shop.html?search=' + encodeURIComponent(query);
                }
            }
        });
        
        // Shop page filters
        $('.filter-checkbox').on('change', function() {
            if ($('.shop-products').length > 0) {
                var filtered = filterProducts();
                renderShopProducts(filtered);
            }
        });
        
        // Category links in navbar
        $('.category-link').on('click', function(e) {
            e.preventDefault();
            var category = $(this).data('category');
            window.location.href = 'shop.html?category=' + encodeURIComponent(category);
        });
        
        // Category links in sidebar
        $('.cat-item a').on('click', function(e) {
            e.preventDefault();
            var href = $(this).attr('href');
            if (href === 'shop.html') {
                window.location.href = href;
            } else {
                window.location.href = 'shop.html?category=' + encodeURIComponent($(this).text().trim());
            }
        });
        
        // Proceed to checkout button
        $('.proceed-to-checkout').on('click', function() {
            var cart = getCart();
            if (cart.length === 0) {
                showToast('السلة فارغة! أضف منتجات أولاً', 'warning');
                return;
            }
            window.location.href = 'checkout.html';
        });
        
        // Contact form submission
        $('#contact-form').on('submit', function(e) {
            e.preventDefault();
            var formData = {
                name: $('#contact-name').val(),
                email: $('#contact-email').val(),
                subject: $('#contact-subject').val(),
                message: $('#contact-message').val()
            };
            submitContactForm(formData);
        });
        
        // Newsletter subscription
        $('.newsletter-form').on('submit', function(e) {
            e.preventDefault();
            var email = $(this).find('input[type="email"]').val();
            if (email) {
                subscribeNewsletter(email);
                $(this).find('input[type="email"]').val('');
            }
        });
        
        // Checkout form submission
        $('#checkout-form').on('submit', function(e) {
            e.preventDefault();
            var formData = {
                firstName: $('#firstName').val(),
                lastName: $('#lastName').val(),
                email: $('#email').val(),
                phone: $('#phone').val(),
                address1: $('#address1').val(),
                address2: $('#address2').val(),
                country: $('#country').val(),
                city: $('#city').val(),
                region: $('#region').val(),
                zip: $('#zip').val()
            };
            submitCheckout(formData);
        });
        
        // Coupon code functionality
        $('.apply-coupon').on('click', function(e) {
            e.preventDefault();
            var code = $('#coupon-code').val();
            if (code === 'TIFA10') {
                showToast('تم تطبيق خصم 10%', 'success');
                var totals = calculateTotals();
                var discount = totals.subtotal * 0.1;
                var newTotal = totals.total - discount;
                $('.cart-total').text(formatPrice(newTotal));
            } else if (code === 'TIFA20') {
                showToast('تم تطبيق خصم 20%', 'success');
                var totals = calculateTotals();
                var discount = totals.subtotal * 0.2;
                var newTotal = totals.total - discount;
                $('.cart-total').text(formatPrice(newTotal));
            } else if (code) {
                showToast('كود الخصم غير صحيح', 'error');
            }
        });
        
        // Handle URL parameters for search/category
        var urlParams = new URLSearchParams(window.location.search);
        
        if (urlParams.get('search')) {
            var searchQuery = urlParams.get('search');
            if ($('.shop-products').length > 0) {
                var searchResults = searchProducts(searchQuery);
                renderShopProducts(searchResults);
            }
        }
        
        if (urlParams.get('category')) {
            var category = urlParams.get('category');
            if ($('.shop-products').length > 0) {
                var categoryProducts = filterByCategory(category);
                renderShopProducts(categoryProducts);
            }
        }
    });

    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Vendor carousel
    $('.vendor-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:2
            },
            576:{
                items:3
            },
            768:{
                items:4
            },
            992:{
                items:5
            },
            1200:{
                items:6
            }
        }
    });


    // Related carousel
    $('.related-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            }
        }
    });
    
})(jQuery);
