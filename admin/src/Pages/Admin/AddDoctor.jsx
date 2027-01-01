import React from 'react'
import { assets } from '../../assets/assets'

const AddDoctor = () => {


    return (
        <form>
            <p>Add Doctor</p>

            <div>
                <div>
                    <label htmlFor="doc-img">
                        <img src={assets.upload_area} alt="" />
                    </label>

                    <input type="file" id="doc-img" hidden />
                    <p>Upload Doctor Image</p>
                </div>

                <div>
                    <div>

                        <div>
                            <p>Doctor Name</p>
                            <input type="text" placeholder='Name' required />
                        </div>

                        <div>
                            <p>Doctor Email</p>
                            <input type="email" placeholder='Email' required />
                        </div>

                        <div>
                            <p>Doctor Password</p>
                            <input type="password" placeholder='Password' required />
                        </div>

                        <div>
                            <p>Doctor Experience</p>
                            <select>
                                <option value="" id=""> </option>
                                <option value="1">1 Year</option>
                                <option value="2">2 Years</option>
                                <option value="3">3 Years</option>
                                <option value="4">4 Years</option>
                                <option value="5">5 Years</option>
                                <option value="6">6 Years</option>
                                <option value="7">7 Years</option>
                                <option value="8">8 Years</option>
                                <option value="9">9 Years</option>
                                <option value="10">10 Years</option>
                            </select>
                        </div>

                        <div>
                            <p>Doctor Fees</p>
                            <input type="number" placeholder='Fees' required />
                        </div>
                    </div>

                    <div>
                        <div>
                            <p>Doctor Specialization</p>
                            <select name="" id="">
                                <option value="">Select</option>
                                <option value="General physician">General physician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Pediatricians">Pediatricians</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default AddDoctor