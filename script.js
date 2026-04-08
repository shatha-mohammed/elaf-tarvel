// الانتظار حتى يتم تحميل عناصر الصفحة بالكامل
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تعريف العناصر (DOM Elements)
    const navbar = document.getElementById('navbar');
    const menu = document.querySelector('#mobile-menu'); // أيقونة الثلاث خطوط
    const menuLinks = document.querySelector('.nav-links'); // القائمة نفسها

    // 2. وظيفة الهامبرغر منيو (فتح وإغلاق القائمة)
    menu.addEventListener('click', () => {
        menu.classList.toggle('is-active'); // عشان الهامبرغر يصير X
        menuLinks.classList.toggle('active'); // عشان القائمة تظهر من اليمين
    });

    // 3. وظيفة لمراقبة التمرير (تغيير لون الناف بار)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. إغلاق المنيو تلقائياً عند الضغط على أي رابط (تجربة مستخدم أفضل)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('is-active');
            menuLinks.classList.remove('active');
        });
    });

    // 5. زر "ابدأ رحلتك" بتصميم مودرن
const ctaButton = document.querySelector('.cta-button');
if(ctaButton) {
    ctaButton.addEventListener('click', () => {
        Swal.fire({
            title: 'أهلاً بكِ في إيلاف للسياحة!',
            text: 'سيتم نقلك لصفحة الحجز قريباً لتصميم رحلتك الهندسية.',
            icon: 'success',
            confirmButtonColor: '#ff5a5f',
            confirmButtonText: 'حسناً'
        });
    });
}

// 6. فورم التواصل بتصميم مودرن
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'تم الإرسال بنجاح!',
            text: 'شكراً لتواصلك يا مهندسة شذا، فريقنا سيرد عليكِ خلال 24 ساعة.',
            icon: 'info',
            confirmButtonColor: '#333',
            confirmButtonText: 'ممتاز'
        });
        contactForm.reset();
    });
}
});