# cách xây dựng framework ngay từ đầu

- dựa vào menu, mpdule để xây dụng ví dụ:
-----Danh sách sản phẩm-----Trang sản phẩm single
-----Giỏ hàng
-----Thanh toán-----Phương thức thanh toán
               -----Trường nào
               -----Tính thuế 

- khi bắt đâu khởi tạo một dự án init playwright bằng lệnh 'npm init playwright@latest'
    + vào file playwright.config.ts: 
        + tại project: nếu dự án không chạy trên nhiều browser thì cần phải xoá bớt
        + trace: 'on',
        + reporter: 'html',
        + chia ra hai môi trường .env ( chứa BASE_URL)
**Cách lấy biến môi trường khi có 2 file .evn.dev + .evn.prod**

-   trong file playwright.config.ts
+    import dotenv from 'dotenv';
+    import path from 'path';
+   const env = process.env.ENV || 'dev';
    dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });

+ khi chạy sẽ dùng câu lệnh: ENV=dev  npx playwright test tests/e2e/dashboard/authentication/login.spec.ts  
+ trong file .spec.ts thì sẽ gọi **process.env.BASE_URL**

+ có thẻ chạy debug bằng cách click phải vào đấu + ở góc dưới --> chọn **JavaScript Debug Terminal**

- Bài toán thực tế: khi chạy 1000 tests 
+ --> tại folder test results có file trace.zip khá nặng --> xoá định kì lưu ở servẻ 20 ngày gần nhất 
+ bắn report: sử dụng customer hook để bắn note về discord hoặc slack
+ khi chạy npm playwright g "" --> sẽ đề test result của những lần chạy trước khi chạy 2 workders
+ => MỖI LẦN CHẠY => DEFINE OUTPUT_PATH

- Có 3 styles để xay dựng POM
    + Extends
    + POM manager: mỗi khi dùng cái nào thì dùng class POMmanager{ get("")}  
    + Return other POM

reporter: [
    ['list'], // console reporter
    ['html'], // HTML report local
    [
      'playwright-qase-reporter',
      {
        mode: 'testops', // hoặc 'off' khi develop local
        debug: false,
        testops: {
          api: {
            token: process.env.QASE_TESTOPS_API_TOKEN,
          },
          project: 'YOUR_PROJECT_CODE', // ví dụ: 'DEMO'
          uploadAttachments: true,
          run: {
            complete: true, // auto-complete run sau khi chạy xong
          },
        },
      },
    ],
  ],