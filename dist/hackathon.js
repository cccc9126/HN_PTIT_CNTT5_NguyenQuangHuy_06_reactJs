class Audience {
    constructor(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        console.log(`ID: ${this.id}| Name: ${this.name}| Email: ${this.email}| Phone: ${this.phone}`);
    }
}
class Movie {
    constructor(id, title, genre, ticketPrice, isShowing) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = isShowing;
    }
    startShow() {
        return this.isShowing = true;
    }
    stopShow() {
        return this.isShowing = false;
    }
}
class ActionMovie extends Movie {
    constructor(id, title, genre, ticketPrice, isShowing) {
        super(id, title, "ActionMovie", ticketPrice, isShowing);
    }
    getSpecialOffers() {
        return `Ưu đãi: "Miễn phí bắp rang" , "Tặng poster"`;
    }
    getMovieInfo() {
        return `Mô tả: "Phim hành động gây cấn, kỹ xảo hoành tráng`;
    }
    calculateTicketCost(quantity) {
        return quantity * this.ticketPrice;
    }
}
class ComedyMovie extends Movie {
    constructor(id, title, genre, ticketPrice, isShowing) {
        super(id, title, "ComedyMovie", ticketPrice, isShowing);
    }
    getSpecialOffers() {
        return `Ưu đãi: "Giảm 10% cho nhóm trên 4 người" `;
    }
    getMovieInfo() {
        return `Mô tả: "Phim hài nhẹ nhàng, vui nhộn`;
    }
    calculateTicketCost(quantity) {
        return quantity * this.ticketPrice;
    }
}
class AnimationMovie extends Movie {
    constructor(id, title, genre, ticketPrice, isShowing) {
        super(id, title, "AnimationMovie", ticketPrice, isShowing);
    }
    getSpecialOffers() {
        return `Ưu đãi: "Giảm giá cho trẻ em dưới 12 tuổi`;
    }
    getMovieInfo() {
        return `Mô tả: "Phim hoạt hình với hình ảnh sống động`;
    }
    calculateTicketCost(quantity) {
        return quantity * this.ticketPrice;
    }
}
class TicketBooking {
    constructor(bookingId, audience, movie, quantity, totalPrice) {
        this.bookingId = bookingId;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    getDetails() {
        console.log(`ID: ${this.bookingId} | Audience: ${this.audience.name}
Movie: ${this.movie.title} | Quantity: ${this.quantity} | Total Price: ${this.totalPrice} VND`);
    }
}
class Cinema {
    constructor() {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
    }
    addMovie(movie) {
        movie.id = this.movies.length;
        this.movies.push(movie);
    }
    addAudience(name, email, phone) {
        let idAu = this.audiences.length;
        let newAu = new Audience(idAu, name, email, phone);
        this.audiences.push(newAu);
        return newAu;
    }
    bookTickets(audienceId, movieId, quantity) {
        let checkAu = this.audiences.find((au) => au.id === audienceId);
        if (checkAu) {
            let checkMov = this.movies.find((mov) => mov.id === movieId);
            if (checkMov) {
                let bookingId = this.bookings.length;
                let total = checkMov.calculateTicketCost(quantity);
                let newBooking = new TicketBooking(bookingId, checkAu, checkMov, quantity, total);
                this.bookings.push(newBooking);
                return newBooking;
            }
            else {
                console.log("Không tìm thấy phim nào");
                return null;
            }
        }
        else {
            console.log("Không tìm thấy khách hàng.");
            return null;
        }
    }
    cancelMovie(movieId) {
        let checkMov = this.movies.find((mov) => mov.id === movieId);
        if (checkMov) {
            checkMov.stopShow();
        }
        else {
            console.log("Không tìm thấy phim.");
        }
    }
    listShowingMovies() {
        let listMov = this.movies.filter((mov) => mov.isShowing);
        if (listMov.length === 0) {
            console.log(" Hiện không có phim nào đang chiếu.");
            return;
        }
        listMov.forEach((mov) => {
            console.log("============================");
            console.log(`ID: ${mov.id}`);
            console.log(`Tiêu đề: ${mov.title}`);
            console.log(`Thể loại: ${mov.genre}`);
            console.log(`Giá vé: ${mov.ticketPrice} VND`);
            console.log(`Mô tả: ${mov.getMovieInfo()}`);
            console.log(`Ưu đãi: ${mov.getSpecialOffers()}`);
        });
    }
    listAudienceBookings(audienceId) {
        let checkAu = this.bookings.filter((au) => au.audience.id === audienceId);
        if (checkAu) {
            checkAu.forEach((book) => {
                console.log(`Movie: ${book.movie.title}`);
            });
        }
        else {
            console.log("Không tìm thấy khán giả");
        }
    }
    calculateTotalRevenue() {
        let total = this.bookings.reduce((total, book) => total + book.totalPrice, 0);
        return total;
    }
    getMovieGenreCount() {
        let Action = this.movies.reduce((sum, mov) => (mov.genre === "ActionMovie" ? sum + 1 : sum), 0);
        let Comedy = this.movies.reduce((sum, mov) => (mov.genre === "ComedyMovie" ? sum + 1 : sum), 0);
        let Animation = this.movies.reduce((sum, mov) => (mov.genre === "AnimationMovie" ? sum + 1 : sum), 0);
        console.log(`Action: ${Action}| Comedy: ${Comedy}| Animation: ${Animation}`);
    }
    getMovieSpecialOffers(movieId) {
        let checkMov = this.movies.find((book) => book.id === movieId);
        if (checkMov) {
            let offer = checkMov.getSpecialOffers();
            console.log(offer);
        }
        else {
            console.log("Không tìm thấy flim");
        }
    }
    findMovieById(collection, id) {
        let Mov = collection.find((mov) => mov.id === id);
        if (Mov) {
            return Mov;
        }
        else {
            return undefined;
        }
    }
    findAudienceById(collection, id) {
        let Au = collection.find((au) => au.id === id);
        if (Au) {
            return Au;
        }
        else {
            return undefined;
        }
    }
    findTicketBookingById(collection, id) {
        let book = collection.find((book) => book.bookingId === id);
        if (book) {
            return book;
        }
        else {
            return undefined;
        }
    }
}
function menu() {
    let cinema = new Cinema();
    let choice = 0;
    do {
        choice = Number(prompt(`============= MENU ==============
1.  Thêm khán giả
2.  Thêm phim mới
3.  Đặt vé
4.  Ngừng chiếu phim
5.  Hiển thị danh sách phim đang chiếu
6.  Hiển thị các đặt vé của 1 khán giả
7.  Tính và hiển thị tổng doanh thu
8.  Đếm số lượng từng thể loại phim
9.  Tìm kiếm và hiển thị thông tin bằng mã định danh
10. Hiển thị thông tin của một phim
11. Thoát chương trình`));
        switch (choice) {
            case 1: {
                let name = "";
                let email = "";
                let phone = "";
                while (name.trim().length == 0)
                    name = String(prompt("Nhập tên:"));
                while (email.trim().length == 0)
                    email = String(prompt("Nhập email:"));
                while (phone.trim().length == 0)
                    phone = String(prompt("Nhập SĐT:"));
                cinema.addAudience(name, email, phone);
                console.log("Thêm khán giả thành công!");
                break;
            }
            case 2: {
                let title = "";
                while (title.trim().length == 0)
                    title = String(prompt("Nhập tên phim:"));
                let genreChoice = 0;
                while (genreChoice !== 1 && genreChoice !== 2 && genreChoice !== 3) {
                    genreChoice = Number(prompt(`Chọn thể loại:
1. Hành động
2. Hài
3. Hoạt hình`));
                }
                let ticketPrice = Number(prompt("Nhập giá vé:"));
                if (isNaN(ticketPrice) || ticketPrice <= 0) {
                    console.log(" Giá vé không hợp lệ!");
                    break;
                }
                let newMovie;
                switch (genreChoice) {
                    case 1:
                        newMovie = new ActionMovie(0, title, "ActionMovie", ticketPrice, true);
                        break;
                    case 2:
                        newMovie = new ComedyMovie(0, title, "ComedyMovie", ticketPrice, true);
                        break;
                    case 3:
                        newMovie = new AnimationMovie(0, title, "AnimationMovie", ticketPrice, true);
                        break;
                }
                cinema.addMovie(newMovie);
                console.log("Thêm phim thành công!");
                break;
            }
            case 3: {
                let audienceId = Number(prompt("Nhập ID khán giả:"));
                let movieId = Number(prompt("Nhập ID phim:"));
                let quantity = Number(prompt("Nhập số lượng vé:"));
                let booking = cinema.bookTickets(audienceId, movieId, quantity);
                if (booking) {
                    console.log(" Đặt vé thành công!");
                    booking.getDetails();
                }
                break;
            }
            case 4: {
                let movieId = Number(prompt("Nhập ID phim muốn ngừng chiếu:"));
                cinema.cancelMovie(movieId);
                console.log("Đã ngừng chiếu phim.");
                break;
            }
            case 5: {
                console.log("📽️ Danh sách phim đang chiếu:");
                cinema.listShowingMovies();
                break;
            }
            case 6: {
                let audienceId = Number(prompt("Nhập ID khán giả:"));
                cinema.listAudienceBookings(audienceId);
                break;
            }
            case 7: {
                let total = cinema.calculateTotalRevenue();
                console.log(`Tổng doanh thu: ${total} VND`);
                break;
            }
            case 8: {
                cinema.getMovieGenreCount();
                break;
            }
            case 9: {
                let type = Number(prompt(`Tìm kiếm theo:
1. Khán giả
2. Phim
3. Đặt vé`));
                let id = Number(prompt("Nhập ID:"));
                switch (type) {
                    case 1: {
                        let au = cinema.findAudienceById(cinema.audiences, id);
                        if (au)
                            au.getDetails();
                        else
                            console.log("Không tìm thấy khán giả.");
                        break;
                    }
                    case 2: {
                        let mov = cinema.findMovieById(cinema.movies, id);
                        if (mov)
                            console.log(mov.getMovieInfo());
                        else
                            console.log("Không tìm thấy phim.");
                        break;
                    }
                    case 3: {
                        let book = cinema.findTicketBookingById(cinema.bookings, id);
                        if (book)
                            book.getDetails();
                        else
                            console.log("Không tìm thấy đặt vé.");
                        break;
                    }
                    default:
                        console.log("Lựa chọn không hợp lệ!");
                }
                break;
            }
            case 10: {
                let movieId = Number(prompt("Nhập ID phim:"));
                let mov = cinema.findMovieById(cinema.movies, movieId);
                if (mov) {
                    console.log(" Thông tin chi tiết phim:");
                    console.log(`ID: ${mov.id}`);
                    console.log(`Tiêu đề: ${mov.title}`);
                    console.log(`Thể loại: ${mov.genre}`);
                    console.log(`Giá vé: ${mov.ticketPrice} VND`);
                    console.log(`Đang chiếu: ${mov.isShowing ? "Có" : "Không"}`);
                    console.log(`Mô tả: ${mov.getMovieInfo()}`);
                    console.log(`Ưu đãi: ${mov.getSpecialOffers()}`);
                }
                else {
                    console.log(" Không tìm thấy phim.");
                }
                break;
            }
            case 11:
                console.log(" Tạm biệt!");
                break;
            default:
                console.log(" Lựa chọn không hợp lệ, vui lòng thử lại.");
        }
    } while (choice !== 11);
}
menu();
export {};
//# sourceMappingURL=hackathon.js.map