"use client"

import { BACKEND_URL_V1 } from '@/lib/constants';
import axios from 'axios';
import React, { useEffect } from 'react'

const HeadersAxios = () => {
    useEffect(() => {
    const token = localStorage.getItem("aToken");
    console.log("aToken---", token);
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    (async () => {
      await axios.interceptors.response.use(
        (response) => response,
        (error) => {
          if (error.response.status === 401) {
            (async () => {
              const accesToken = JSON.parse(
                localStorage.getItem("aToken") as string
              );
              const refreshToken = JSON.parse(
                localStorage.getItem("rToken") as string
              );

              const res = await axios.post(
                `${BACKEND_URL_V1}/users/refreh-token`,
                { refreshToken, accesToken }
              );
              const result = res.data?.data;
              console.log(res.data);
              if (res.status === 200) {
                localStorage.setItem(
                  "rToken",
                  JSON.stringify(result?.refreshToken)
                );
                localStorage.setItem(
                  "aToken",
                  JSON.stringify(result?.accesToken)
                );
                localStorage.setItem("user", JSON.stringify(result?.userData));
                // toast.success(result?.message || "Login successful");
                return;
              }
            })();
          }
          return Promise.reject(error);
        }
      );
    })();
  });
  return (
    <>
    </>
  )
}

export default HeadersAxios
