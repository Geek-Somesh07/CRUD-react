import "../App.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Create = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const header = { "Acess-Control-Allow-Origin": "*" };
	const history = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("clicked");
		axios
			.post("https://68db6d19445fdb39dc2559c1.mockapi.io/crud-youtube", {
				name: name,
				email: email,
				header
			})
			.then(() => {
				history("/read");
			});
	};
	return (
		<>
			<h1>Create</h1>
			<form>
				<div className="mb-3">
					<label for="exampleInputPassword1" className="form-label">
						Name
					</label>
					<input
						type="text"
						className="form-control"
						onChange={(e) => setName(e.target.value)}
					/>
				</div>
				<div className="mb-3">
					<label for="exampleInputEmail1" className="form-label">
						Email address
					</label>
					<input
						type="email"
						className="form-control"
						onChange={(e) => setEmail(e.target.value)}
					/>
				</div>

				<button
					type="submit"
					className="btn btn-primary"
					onClick={handleSubmit}
				>
					Submit
				</button>
			</form>
		</>
	);
};

export default Create;
