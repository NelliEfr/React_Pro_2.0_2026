import { useGetUsersQuery } from "entities/user";

export function useUsersList() {
    const { data: users = [], isLoading, error, isFetching } = useGetUsersQuery();

    return {
      users,
      isLoading
    };
}