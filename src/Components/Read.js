import React, { useState, useEffect } from "react";
import axios from "axios";

const Read = () => {
	const [data, setdata] = useState([]);

	function getData() {
		axios
			.get("https://68db6d19445fdb39dc2559c1.mockapi.io/crud-youtube")
			.then((res) => {
				console.log(res.data);
				setdata(res.data);
			});
	}
	function handleDelete(id) {
		axios
			.delete(`https://68db6d19445fdb39dc2559c1.mockapi.io/crud-youtube/${id}`)
			.then(() => {
				getData();
			});
	}
	useEffect(() => {
		getData();
	}, []);

	return (
		<>
			<h2>Read Operation</h2>
			<table className="table">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Name</th>
						<th scope="col">Email</th>
						<th scope="col"></th>
						<th scope="col"></th>
					</tr>
				</thead>

				{data.map((eachData) => {
					return (
						<>
							<tbody>
								<tr>
									<th scope="row">{eachData.id}</th>
									<td>{eachData.name}</td>
									<td>{eachData.email}</td>
									<td>
										<button className="btn btn-success">Edit</button>
									</td>
									<td>
										<button
											className="btn btn-danger"
											onClick={() => handleDelete(eachData.id)}
										>
											Delete
										</button>
									</td>
								</tr>
							</tbody>
						</>
					);
				})}
			</table>
		</>
	);
};

export default Read;
