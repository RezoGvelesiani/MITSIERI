"use strict";
const catalog = [
  {
    id: "classic", type: "qvevri", image: "classic.jpg", position: "center 50%",
    name: ["კლასიკური ჭური", "Classic churi"],
    description: ["მომრგვალებული მუცელი, გამოკვეთილი ყელი და წაწვეტებული ძირი.", "A rounded body, defined neck and tapered base."],
    use: ["მარანში ტრადიციული განთავსებისთვის. მოცულობა და დამუშავება შეკვეთით თანხმდება.", "For traditional cellar installation. Capacity and finish are agreed for each order."],
    shape: "M69 27V44C52 50 39 66 39 87C39 108 58 126 88 153C118 126 137 108 137 87C137 66 124 50 107 44V27Z"
  },
  {
    id: "wide", type: "qvevri", image: "wide.jpg", position: "center 55%",
    name: ["ფართოყელიანი ჭური", "Wide-mouth churi"],
    description: ["ფორმა გამოკვეთილი, ფართო ღიობით.", "A profile with a pronounced, wider opening."],
    use: ["ყელის სასურველი შიდა დიამეტრი შეკვეთისას მიუთითე, რათა თავსახურისა და წვდომის ზომები შევათანხმოთ.", "Specify the clear opening so we can agree lid fit and access dimensions."],
    shape: "M58 28V43C47 50 35 65 35 87C35 111 57 130 88 153C119 130 141 111 141 87C141 65 129 50 118 43V28Z"
  },
  {
    id: "tall", type: "qvevri", image: "tall.jpg", position: "center 48%",
    name: ["მაღალი ჭური", "Tall churi"],
    description: ["წაგრძელებული პროფილი და ქვედა ნაწილისკენ ვიწრო ფორმა.", "An elongated body narrowing toward the base."],
    use: ["მიუთითე ხელმისაწვდომი სიმაღლე და მაქსიმალური სიგანე. საბოლოო ზომებს სახელოსნოსთან შევათანხმებთ.", "Share your available height and maximum width. Final dimensions are agreed with the workshop."],
    shape: "M74 19V37C59 44 46 65 46 87C46 111 63 137 88 155C113 137 130 111 130 87C130 65 117 44 102 37V19Z"
  },
  {
    id: "custom", type: "custom", image: "garden.jpg", position: "center 54%",
    name: ["ინდივიდუალური ჭური", "Made-to-order churi"],
    description: ["შენი მარნისთვის შერჩეული ტევადობა, პროპორციები და ყელის ზომა.", "Capacity, proportions and mouth size selected for your cellar."],
    use: ["მიაწოდე სივრცის ზომები და ქვევრების რაოდენობა. მომზადებამდე დავაზუსტებთ ფორმას, მისადგომსა და მიწოდების პირობებს.", "Share your space and quantity. Confirm form, site access and delivery terms before production."],
    shape: "M68 25V42C51 49 36 66 36 88C36 108 56 130 88 154C120 130 140 108 140 88C140 66 125 49 108 42V25Z"
  },
  {
    id: "jug", type: "clay", image: "tableware.jpg", position: "15% 50%",
    name: ["თიხის დოქი", "Clay jug"],
    description: ["ვიწროყელიანი ჭურჭლის ფორმა. ტევადობა და დასრულება შეკვეთით.", "A narrow-neck vessel profile. Capacity and finish by request."],
    use: ["შეკვეთის წინ მიუთითე გამოყენების მიზანი, სასურველი ტევადობა და ფორმა.", "Specify intended use, capacity and profile before ordering."],
    shape: "M75 23H97L96 37C98 55 108 64 113 77C128 77 134 59 127 54C120 49 111 51 105 57M75 23L76 38C75 62 56 68 52 101C49 124 59 142 72 147H106C120 140 126 118 121 96C116 72 100 58 96 37"
  },
  {
    id: "bowl", type: "clay", image: "tableware.jpg", position: "60% 76%",
    name: ["თიხის ჯამი", "Clay bowl"],
    description: ["ღია, დაბალი ფორმა. გარე დიამეტრი და სიღრმე შეთანხმებით.", "An open, low profile. Outer diameter and depth by request."],
    use: ["მიუთითე სასურველი გამოყენება, სიღრმე და ზედაპირის დამუშავება.", "Tell us how you plan to use it, along with your preferred depth and surface finish."],
    shape: "M35 88H141C137 117 120 135 102 139H74C55 135 39 117 35 88ZM38 94H138"
  },
  {
    id: "mini", type: "clay", image: "tableware.jpg", position: "88% 57%",
    name: ["დეკორატიული მინი-ჭური", "Decorative miniature churi"],
    description: ["ქვევრის ფორმის დეკორატიული ნივთი სახლისთვის ან საჩუქრად.", "A qvevri-inspired decorative piece for the home or a gift."],
    use: ["ინდივიდუალური ზომისა და წარწერის შესაძლებლობა შეთანხმებით.", "Ask about custom sizing or a personalised inscription."],
    shape: "M74 58H102V68C118 75 124 89 122 101C120 118 106 131 88 146C70 131 56 118 54 101C52 89 58 75 74 68Z"
  }
];
