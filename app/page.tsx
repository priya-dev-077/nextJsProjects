"use client";
import { GridColDef } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState();

  const getAll = async () => {
    try {
      const { data } = await axios.get("https://dummyjson.com/todos");
      setFormData(data.todos);
      console.log("data:", data.todos);
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  useEffect(() => {
    getAll();
  }, []);

  const row = formData?.map((val) => val) as any;
  const column: GridColDef[] = [
    {
      field: "todo",
      headerName: "Todo",
      flex: 1,
      minWidth: 500,
    },
    {
      field: "completed",
      headerName: "Status",
      flex: 1,
      minWidth: 50,
    },
    {
      field: "userId",
      headerName: "User Id",
      flex: 1,
      minWidth: 50,
    },
  ];

  return (
    <div>
      <DataGrid
        rows={row}
        columns={column}
        getRowId={(row: any) => `${row?.id}_${row?.userId}`}
        initialState={{
          pagination:{
            paginationModel:{
              pageSize: 5
            }
          }
        }}
        pageSizeOptions={[5,10,25,50,0]}
        // hideFooter
      />
    </div>
  );
}
