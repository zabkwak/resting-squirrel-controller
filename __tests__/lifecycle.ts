import * as path from 'path';
import rs from 'resting-squirrel';
import Controller from '../src';

export const app = rs({ log: false, responseStrictValidation: true });

before(async function () {
	this.timeout(10000);
	await Controller.registerDirectory(app, path.resolve(__dirname, './data/controllers'));
	await new Promise((resolve, reject) =>
		app.start((err) => {
			if (err) {
				reject(err);
				return;
			}
			resolve(null);
		}),
	);
});

after((done) => {
	app.stop(done);
});
