// The owner's 6-day program. Exercise rows are [library name, sets, reps, rest, note].
window.PROGRAM=(()=>{
const walk="Đi bộ máy nhẹ · 3 phút";
const pullBlock=[
 ["Dead Hang",3,"20-40","60 giây","giây treo"],
 ["Scapular Pull-up",2,"8-10","60 giây"],
 ["Negative Pull-up",2,"3","2 phút","mỗi lần hạ 3–5 giây · không đủ sức thì thay bằng Assisted Pull-up 2 × 8–10"],
 ["Chin Tuck",2,"10","45 giây"],
 ["Wall Slide",2,"12","60 giây"],
 ["Thoracic Extension",2,"10","60 giây"],
 ["Band Pull-apart",2,"15-20","45 giây"],
 ["Doorway Chest Stretch",2,"30","–","giây giữ"]
];
return {
 name:"Lịch 6 buổi",
 tips:[
  "Thứ tự buổi tập: khởi động (8–10 phút) → tập chính → cardio.",
  "2 tuần đầu: mỗi bài khoảng 2 hiệp, tạ nhẹ, chừa 3–4 reps trước khi hết sức.",
  "Từ tuần 3: tăng dần về số hiệp đầy đủ.",
  "Tăng tạ nhẹ (khoảng 2,5–5%) khi làm được mức reps cao nhất ở tất cả các hiệp với kỹ thuật tốt."
 ],
 days:[
  {title:"Thân trên A",focus:"Ngực trên · Lưng · Vai · Tay · Cẳng tay · Chống đẩy",time:"65–85 phút",
   warmup:[walk,"Arm Circles · 15 vòng xuôi + 15 vòng ngược","Band Pull-apart · 2 × 12","Scapular Push-up · 1 × 10"],
   items:[
    ["Incline Dumbbell Press",3,"8-12","2–3 phút"],["Lat Pulldown",3,"8-12","2 phút"],["Chest-Supported Row",3,"10-12","2 phút"],
    ["Lateral Raise",3,"12-15","60–90 giây"],["Dumbbell Reverse Fly",2,"12-15","60–90 giây"],["Dumbbell Biceps Curl",2,"10-12","60–90 giây"],
    ["Triceps Pushdown",2,"10-12","60–90 giây"],["Wrist Curl",2,"12-15","45–60 giây"],["Push-up",2,"8-15","60–90 giây"]],
   cardio:"Đi bộ máy (Treadmill Walking) · 10 phút"},
  {title:"Chân A + Bụng",focus:"Đùi · Mông · Đùi sau · Bắp chân · Cơ bụng",time:"60–75 phút",
   warmup:[walk,"Xoay khớp hông, gối, cổ chân · 15 vòng mỗi chiều","Bodyweight Squat · 2 × 12","Glute Bridge · 1 × 12","Leg Swings · 10 mỗi chân"],
   items:[
    ["Leg Press",3,"8-12","2–3 phút"],["Back Extension",3,"10-12","90–120 giây","không cong lưng, không ngửa quá mức"],["Seated Leg Curl",3,"10-12","90 giây"],
    ["Leg Extension",2,"12-15","90 giây"],["Standing Calf Raise",3,"12-15","60–90 giây"],["Cable Crunch",3,"12-15","60–90 giây"],["Pallof Press",2,"10-12","45–60 giây","mỗi bên"]],
   cardio:"Đi bộ máy · không bắt buộc, 5–10 phút nếu có thời gian"},
  {title:"Calisthenics + Cardio + Tư thế",focus:"Tập xà · Cổ · Vai · Lưng trên",time:"60–75 phút",
   warmup:[walk,"Arm Circles · 15 vòng mỗi chiều","Wrist Circles · 15 vòng mỗi chiều","Scapular Pull-up · 1 × 6–8","Band Pull-apart · 1 × 15"],
   items:pullBlock,cardio:"Đi bộ máy · tuần 1: 20 phút, từ tuần 2: 25 phút"},
  {title:"Thân trên B",focus:"Ngực · Lưng · Vai · Tay · Dips",time:"60–80 phút",
   warmup:[walk,"Arm Circles · 15 vòng mỗi chiều","External Rotation với dây · 2 × 12","Scapular Push-up · 1 × 10","Face Pull nhẹ với dây · 1 × 12"],
   items:[
    ["Assisted Pull-up",3,"8-10","2 phút"],["Seated Cable Row",3,"10-12","2 phút"],["Dumbbell Shoulder Press",2,"8-10","2 phút"],
    ["Chest Press Machine",3,"8-12","2 phút"],["Cable Lateral Raise",3,"12-15","60–90 giây"],["Face Pull",3,"12-15","60–90 giây"],
    ["Dumbbell Biceps Curl",2,"10-12","60–90 giây"],["Reverse Curl",2,"10-12","60–90 giây"],["Assisted Dip",2,"6-10","90 giây"]],
   cardio:"Đi bộ máy · 10 phút"},
  {title:"Calisthenics nhẹ + Cardio + Tư thế",focus:"Buổi nhẹ: kỹ thuật, kiểm soát, phục hồi",time:"55–70 phút",
   warmup:[walk,"Arm Circles · 15 vòng mỗi chiều","Nhún vai (Shoulder Shrug) · 12–15","Scapular Push-up · 1 × 10","Cat-Cow · 10 lần"],
   items:pullBlock,cardio:"Đi bộ máy · 25 phút"},
  {title:"Chân B + Bụng",focus:"Đùi · Mông · Bắp chân · Cơ bụng",time:"60–75 phút",
   warmup:[walk,"Hip Circles · 10 vòng mỗi chiều","Bodyweight Squat · 2 × 12","Glute Bridge · 1 × 15","Cat-Cow · 10 lần"],
   items:[
    ["Goblet Squat",3,"8-12","2 phút"],["Bulgarian Split Squat",3,"8-10","2 phút","mỗi bên"],["Hip Thrust",3,"10-12","2 phút"],
    ["Seated Leg Curl",2,"12-15","90 giây"],["Standing Calf Raise",3,"12-15","60–90 giây"],["Hanging Knee Raise",3,"10-15","90 giây"],["Plank",3,"30-60","60 giây","giây giữ"]],
   cardio:"Đi bộ máy · tùy chọn, 10–15 phút"},
  {title:"",focus:"",time:"",warmup:[],items:[],cardio:""}
 ]
};
})();
