export type Listing = { id:string; type:'PRODUCT'|'SERVICE'; title:string; category:string; description:string; price:number; rating:number; sales:string; icon:string; tone:string };
export const listings: Listing[] = [
 {id:'p1',type:'PRODUCT',title:'حزمة قوالب سوشيال ميديا',category:'تصميم',description:'مجموعة قوالب قابلة للتعديل لمنشورات المنصات الاجتماعية.',price:180,rating:4.9,sales:'١٢٠ عملية بيع',icon:'▧',tone:'violet'},
 {id:'p2',type:'PRODUCT',title:'مجموعة أيقونات UI احترافية',category:'موارد رقمية',description:'أيقونات منظمة للاستخدام في واجهات التطبيقات والمواقع.',price:95,rating:4.8,sales:'٨٤ عملية بيع',icon:'✦',tone:'blue'},
 {id:'p3',type:'PRODUCT',title:'قالب سيرة ذاتية حديث',category:'مستندات',description:'قالب CV أنيق قابل للتعديل والطباعة.',price:60,rating:4.7,sales:'٦١ عملية بيع',icon:'▤',tone:'orange'},
 {id:'s1',type:'SERVICE',title:'تصميم شعار وهوية بصرية',category:'تصميم',description:'تصميم شعار مخصص مع ملفات التسليم الأساسية.',price:450,rating:5.0,sales:'٣٨ طلبًا',icon:'◈',tone:'pink'},
 {id:'s2',type:'SERVICE',title:'مونتاج فيديو قصير',category:'فيديو',description:'مونتاج مقاطع قصيرة مناسبة لمنصات التواصل.',price:250,rating:4.9,sales:'٥٢ طلبًا',icon:'▶',tone:'cyan'},
 {id:'s3',type:'SERVICE',title:'إعداد متجر إلكتروني',category:'تطوير',description:'تجهيز متجر إلكتروني أساسي وفق متطلبات واضحة.',price:1200,rating:4.8,sales:'١٩ طلبًا',icon:'⌘',tone:'green'}
];
