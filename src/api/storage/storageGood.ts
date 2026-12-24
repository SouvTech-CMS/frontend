import { axiosClient } from "api/axiosClient"
import { ApiRequest } from "type/api/apiRequest"
import { ApiResponse } from "type/api/apiResponse"
import {
  FullStorageGood,
  StorageGood,
  StorageGoodCreate,
  StorageGoodSearchFilter,
  StorageGoodUpdate,
} from "type/storage/storageGood"
import { WithId } from "type/withId"
import { beautifyBody } from "util/apiRequestBody"

export const getAllStorageGoods = async (
  body: ApiRequest<StorageGoodSearchFilter>,
): Promise<ApiResponse<WithId<FullStorageGood>[]>> => {
  const { data: storageGoodsList } = await axiosClient.post(
    "/storage/good/all/",
    beautifyBody(body),
  )
  return storageGoodsList
}

export const getFullStorageGoodsList = async (
  has_production_info?: boolean,
): Promise<ApiResponse<WithId<StorageGood>[]>> => {
  const { data: storageGoodsList } = await axiosClient.post(
    "/storage/good/all/",
    {
      limit: undefined,
      offset: 0,
      has_production_info,
      search_filter: {
        is_actual: true,
      },
    },
  )
  return storageGoodsList
}

export const getGoodWithStoragesById = async (
  storageGoodId: number,
): Promise<WithId<FullStorageGood>> => {
  const { data: goodWithStorages } = await axiosClient.get(
    `/storage/good/id/${storageGoodId}`,
  )
  return goodWithStorages
}

export const createStorageGood = async (body: StorageGoodCreate) => {
  const { data } = await axiosClient.post<WithId<StorageGood>>(
    "/storage/good/",
    body,
  )
  return data
}

export const updateStorageGood = async (body: StorageGoodUpdate) => {
  const { photo_id, ...storage_good } = body.storage_good
  await axiosClient.put("/storage/good/", { ...body, storage_good })
}

export const getStorageGoodPhoto = async (
  id: number,
  photoId: string,
  size?: number,
  signal?: AbortSignal,
) => {
  const { data } = await axiosClient.get<Blob>(`/storage/good/${id}/photo`, {
    params: { size, v: photoId },
    responseType: "blob",
    signal,
  })
  return data
}

export const uploadStorageGoodPhoto = async (photo: {
  id: number
  file: File
}) => {
  const body = new FormData()
  body.append("file", photo.file)
  const { data } = await axiosClient.put<{ photo_id: string }>(
    `/storage/good/${photo.id}/photo`,
    body,
  )
  return data
}
