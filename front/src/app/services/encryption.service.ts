import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {

  private secretKey = 'b374a26a71490437aa024e4fadd5b497fdff1a8ea6ff12f6fb65af2720b59ccf';
  private iv = CryptoJS.enc.Hex.parse('00000000000000000000000000000000');

  constructor() { }

  encryptData(data: string): string {
    const encrypted = CryptoJS.AES.encrypt(data, CryptoJS.enc.Hex.parse(this.secretKey), {
      iv: this.iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }).toString();
    return encrypted;
  }

  decryptData(encryptedData: string): string {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, CryptoJS.enc.Hex.parse(this.secretKey), {
      iv: this.iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }).toString(CryptoJS.enc.Utf8);
    return decrypted;
  }
}