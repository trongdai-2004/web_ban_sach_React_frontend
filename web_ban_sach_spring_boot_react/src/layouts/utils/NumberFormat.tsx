
function numberFormat(x:number|undefined){

    if(x === undefined){
        return 0;
    }
    if(isNaN(x)){
        return 0;
    }

    // sử dụng hàm toLocaleString để định dạng số với dấu phân cách hàng nghìn

    return x.toLocaleString("vi-VN");
}

export default numberFormat;