//מגיע לפה מהראוטר
//בזמן שהראוטר מוגדר עדיין אין נתוני משתמש לבדוק. אנחנו רק מכינים פונקציה שתופעל כשתגיע בקשה
//מקבל כללים איך היוזר צריך להיראות 
//מידלוור שמחזיר מידלוור לפי הסכמה שקיבלנו
const validate = (schema) => {
    return (req, res, next) => {
        //מפעיל את VALIDATE של JOI
        const { error } = schema.validate(req.body, {
            //מאפשר לקבל את כל השגיאות ולא יעצר בשגיאה הראשונה
            abortEarly: false
        });

        if (error) {
            const err = new Error('נתוני הבקשה אינם תקינים');
            err.status = 400;
            err.type = 'Bad Request';
            err.details = error.details.map(detail => detail.message);
            return next(err);
        }

        next();
    };
};

module.exports = validate;
