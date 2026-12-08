/* ============================================================
   إعدادات الموقع - كل حاجة بتتغير من هنا
   ============================================================
   WHATSAPP_NUMBER: رقم الواتساب اللي الطلبات بتروحله (كود الدولة بدون +)
   غيّره لرقم أي مطعم قبل ما تسلّمه للعميل.
   ============================================================ */

var WHATSAPP_NUMBER = "201028782439"; // <-- رقم محمد (للتجربة). بيتغير لرقم المطعم لكل عميل

var SHOP = {
  name: "كشري هند",
  tagline: "كشري على أصوله - سيدي سالم",
  phoneDisplay: "0102 878 2439",
  currency: "ج.م",
  deliveryFee: 10,
  hours: "يومياً من ١٠ الصبح لـ ٢ بعد نص الليل",
  address: "شارع الجيش، سيدي سالم، كفر الشيخ",
  heroTitle: "كشري على أصوله",
  heroSub: "مطبوخ طازة كل يوم، والتوصيل لحد باب البيت",
  heroImg: "img/hero.jpg",

  sections: [
    {
      id: "koshary",
      title: "الكشري",
      items: [
        { id: "k-medium", name: "كشري وسط", desc: "عدس وأرز ومكرونة، صلصة وشطة على مزاجك", price: 50, img: "img/koshary-medium.jpg" },
        { id: "k-large", name: "كشري كبير", desc: "نفس الطبق بكمية أكبر، يكفي واحد جعان جداً", price: 70, img: "img/koshary-large.jpg" },
        { id: "k-meat", name: "كشري باللحمة", desc: "كشري وسط وعليه لحمة مسبكة، طبق مشبّع", price: 130, img: "img/koshary-meat.jpg" }
      ]
    },
    {
      id: "pasta",
      title: "المكرونة والأرز",
      items: [
        { id: "p-sauce", name: "مكرونة بالصلصة", desc: "مكرونة مسلوقة بصلصة طماطم بلدي", price: 40, img: "img/macaroni.jpg" },
        { id: "r-pudding", name: "أرز بلبن", desc: "أرز بلبن بالقشطة وعليه قرفة", price: 35, img: "img/rice-pudding.jpg" }
      ]
    },
    {
      id: "salad",
      title: "السلطات",
      items: [
        { id: "s-green", name: "سلطة خضراء", desc: "طماطم وخيار وليمون، طازة على الطلب", price: 25, img: "img/salad.jpg" }
      ]
    },
    {
      id: "sweets",
      title: "الحلويات",
      items: [
        { id: "d-basbousa", name: "بسبوسة", desc: "بسبوسة سادة بالسمن البلدي، قطعتين", price: 30, img: "img/basbousa.jpg" }
      ]
    }
  ]
};
