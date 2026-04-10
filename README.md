# Mini Shop BE API

Backend API cho bai Mini Shop, su dung Express + Session + Cookie.

## 1. Cai dat va chay

```bash
npm install
npm run start
```

Server mac dinh chay tai `http://localhost:3000`.

## 2. Chuc nang da lam

- Dang nhap bang session
- Dang xuat, xoa session
- Theme bang cookie (`light` hoac `dark`) song 10 phut
- Trang profile co bo dem so lan truy cap trong phien
- Xem danh sach san pham
- Them san pham vao gio hang
- Xem gio hang
- Trang quan tri (chi user `admin` moi vao duoc)

## 3. Chi tiet endpoint

### Home

- `GET /`
	- Hien thi tieu de `Mini Profile App`
	- Neu chua login: `Ban chua dang nhap`
	- Neu da login: `Xin chao, <username>`
	- Tra ve `theme` dang lay tu cookie

### Theme

- `GET /set-theme/:theme`
	- Chi chap nhan `light` hoac `dark`
	- Luu cookie `theme` trong 10 phut

### Login / Logout / Profile

- `GET /login`
	- Huong dan body can gui

- `POST /login`
	- Body: `{ "username": "<ten_dang_nhap>" }`
	- Luu vao session:
		- `username`
		- `loginTime`
		- `profileViewCount` (khoi tao 0)

- `GET /profile` (can login)
	- Tra ve:
		- Username
		- Login time
		- So lan truy cap `/profile` trong session
	- Moi lan goi endpoint nay, bo dem tang 1

- `GET /logout` (can login)
	- Xoa session
	- Sau logout, goi `/profile` se bi chan (401)

### Mini Shop

- `GET /products`
	- Xem danh sach san pham

- `POST /cart/add` (can login)
	- Body: `{ "productId": 1, "quantity": 2 }`
	- Them san pham vao gio hang trong session

- `GET /cart` (can login)
	- Xem gio hang hien tai

- `GET /admin` (can login + role admin)
	- Chi user co username `admin` moi truy cap duoc

## 4. Luu y

- Session dang dung memory store (phu hop demo/bai tap)
- Neu can trien khai that, nen doi sang Redis hoac database store