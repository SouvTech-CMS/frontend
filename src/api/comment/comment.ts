import { axiosClient } from "api/axiosClient"
import { Comment } from "type/comment/comment"
import { WithId } from "type/withId"

export const getCommentByObjNameAndId = async (
  objectId: number,
  objectName: string,
) => {
  const { data } = await axiosClient.get<WithId<Comment> | null>("/comment/", {
    params: {
      obj_id: objectId,
      obj_name: objectName,
    },
  })
  return data
}

export const createComment = async (comment: Comment) => {
  await axiosClient.post("/comment/", comment)
}

export const updateComment = async (comment: WithId<Comment>) => {
  await axiosClient.put("/comment/", comment)
}

export const deleteComment = async (commentId: number) => {
  await axiosClient.delete(`/comment/${commentId}`)
}
