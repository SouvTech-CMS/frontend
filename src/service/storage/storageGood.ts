import { queryClient } from "api/queryClient"
import {
  createStorageGood,
  updateStorageGood,
  uploadStorageGoodPhoto,
} from "api/storage/storageGood"
import { AxiosError } from "axios"
import { useMutation } from "react-query"
import { notify } from "util/toasts"

export const useStorageGoodCreateMutation = () => {
  return useMutation(createStorageGood, {
    onSuccess: () => {
      queryClient.invalidateQueries("storageGoodsList")
    },
    onError: (error: AxiosError) => {
      const responseData = error.response?.data as { detail?: string }

      if (responseData?.detail) {
        notify(responseData.detail, "error")
      }
    },
  })
}

export const useStorageGoodUpdateMutation = () => {
  return useMutation(updateStorageGood, {
    onSuccess: () => {
      queryClient.invalidateQueries("storageGoodsList")
    },
    onError: (error: AxiosError) => {
      const responseData = error.response?.data as { detail?: string }

      if (responseData?.detail) {
        notify(responseData.detail, "error")
      }
    },
  })
}

export const invalidateStorageGoodPhotos = () => {
  for (const key of [
    "storageGoodsList",
    "goodWithStorages",
    "storageGoodsFullList",
    "goodsWithProductionInfoList",
    "processingOrder",
    "processingOrderByOrderId",
    "placementsList",
    "storageGoodsPopularity",
    "bulkStorageGoods",
    "quantityColorsAnalytics",
    "productivityAnalytics",
  ]) {
    queryClient.invalidateQueries(key)
  }
}

export const useStorageGoodPhotoMutation = () => {
  return useMutation(uploadStorageGoodPhoto, {
    onSuccess: () => {
      invalidateStorageGoodPhotos()
      notify("Photo saved", "success")
    },
    onError: (error: AxiosError<{ detail?: string }>) => {
      const detail = error.response?.data?.detail
      notify(
        typeof detail === "string" ? detail : "Could not upload photo",
        "error",
      )
    },
  })
}
