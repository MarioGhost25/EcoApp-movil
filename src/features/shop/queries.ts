import { useQuery } from "@tanstack/react-query";


export const useGetProducts = () => useQuery({
    queryKey: ["products"],
    queryFn: async () => {
        const response = await fetch("https://ecommerce-node-2a381861ec33.herokuapp.com/eco/products")
        if (!response.ok) {
            throw new Error("Network response was not ok")
        }
        return response.json()
    }
})