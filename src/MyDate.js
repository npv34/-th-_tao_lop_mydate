class MyDate {
    // thuoc tinh
    _day;
    _month;
    _year;
    constructor(day, month, year) {
        this._day = day;
        this._month = month;
        this._year = year;
    }

    getDay() {
        return this._day;
    }

    getMonth() {
        return this._month;
    }

    getYear() {
        return this._year;
    }

    setDay(day) {
        this._day = day;
    }

    setMonth(month) {
        this._month = month;
    }

    setYear(year) {
        this._year = year;
    }

    toString() {
        return this._day + "/" + this._month + "/" + this._year;
    }
}