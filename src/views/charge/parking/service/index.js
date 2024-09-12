import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { ownerApp, core, base } = service;

const urls = {
  getCarCardInfo: `${ownerApp}/CarCard/getCarCardInfo`,
  getCarSpace: `${core}/spc/space/getCarSpace`,
  chargeDetail: `${base}/chr/charge/getChargeDetails`,
  createReceipt: `${base}/chr/receipt/create`,
  getTotalRefundParkAmount: `${base}/chr/charge/totalRefundParkAmount`,
  getEstateDetail: `${base}/chr/charge/arrears/product`,
  totalRefundPark: `${base}/chr/charge/totalRefundPark`,
  getCheckInfo: `${base}/chr/charge/checkInfo`,
  projectIsSharing: `${base}/serial/projectIsSharing`,
};

export default {
  req(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
