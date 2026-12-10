const bcrypt = require('bcrypt');  //ספריית ההצפנה
const { number } = require('joi');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true},

    email: { type: String, required: true, unique: true,
         lowercase: true},
    phone: { type: String, required: true,
        match: /^(?:0[23489][- ]?\d{7}|05\d[- ]?\d{7})$/},

    password: {  type: String, required: true, minlength: 4},

    registrationDate: {  type: Date,default: Date.now},

    borrowedBooks: [{
        code: {  type: Number, required: true },
        name: {  type: String, required: true }}]
});

// התאמת הנתונים שמוחזרים ללקוח
userSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
        return ret;
    }
});

//לוקחים את הסיסמה מוסיפים לה SALT ושומרים אותה בDB ה10 אומר כמה מאמץ לוקח האלגוריתם 
//מה שמקשה על האקרים בניחוש הסיסמה בצורה מהירה-נהפך לאיטי 
// הצפנת הסיסמה לפני שמירת המשתמש
userSchema.pre('save', async function () {

    // יצירת Hash לסיסמה
    this.password = await bcrypt.hash(this.password, 10);
});

//ההשוואה- 
// מקבלים את המייל והסיסמה של המשתמש כפי שהכניס הולכים להצפנת הסיסמא לפי שורת המייל ועושים HASH דומה עם הSALT 
// המתאים לסיסמא ובודקים את שווה
// בדיקת התאמה בין הסיסמה שהוזנה ל-Hash השמור
userSchema.statics.checkPassword = async function (password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
};

//יוצר מודל בשם User, שמאפשר לנו לבצע פעולות מול מסד הנתונים MongoDB
const User = mongoose.model('User', userSchema);

module.exports = User;
